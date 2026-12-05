/**
 * 本机即梦 CLI（dreamina-canvas）0 积分生图桥接服务（小范围本地测试专用）。
 *
 * 启动方式：
 *   node scripts/local-dreamina-bridge.mjs
 *
 * 默认监听：http://127.0.0.1:8788
 * 兼容接口：POST http://127.0.0.1:8788/v1/images/generations
 * - 默认使用 seedream_5.0_lite（2K，0 积分），支持传 high_aes_general_v50_flash / 5.0flash；
 * - 强制传入 --credit-ceiling 0，确保绝不会意外扣除任何付费积分；
 * - 支持传入 reference_image（Data URL），自动上传至测试画布并走 i2i 参考图模式。
 */
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";

const PORT = Number(process.env.DREAMINA_BRIDGE_PORT || 8788);
const PROJECT_ID = process.env.DREAMINA_PROJECT_ID || "2db02525-32e9-4955-b944-1576cee23147";
const ALLOWED_FREE_MODELS = new Map([
  ["seedream_5.0_lite", "seedream_5.0_lite"],
  ["5.0lite", "seedream_5.0_lite"],
  ["high_aes_general_v50_flash", "high_aes_general_v50_flash"],
  ["5.0flash", "high_aes_general_v50_flash"],
  ["seedream_5.0_flash", "high_aes_general_v50_flash"],
]);

/** 使用本机 ffmpeg 将超大 PNG 毫秒级转为高画质 WebP（体积缩小 10-15 倍，肉眼无损），失败则回退原图。 */
function compressToWebp(inputPath) {
  return new Promise((resolve) => {
    const outPath = inputPath.replace(/\.[^.]+$/, ".webp");
    execFile(
      "ffmpeg",
      ["-y", "-i", inputPath, "-c:v", "libwebp", "-quality", "90", "-compression_level", "4", outPath],
      { windowsHide: true, timeout: 15000 },
      (err) => {
        if (!err && fs.existsSync(outPath) && fs.statSync(outPath).size > 4096) {
          resolve({ filePath: outPath, mime: "image/webp" });
        } else {
          const ext = path.extname(inputPath).toLowerCase();
          const mime = ext === ".webp" ? "image/webp" : ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : "image/png";
          resolve({ filePath: inputPath, mime });
        }
      },
    );
  });
}

/** 将底层即梦错误转译为普通创作者看得懂的友好提示。 */
function humanizeDreaminaError(raw) {
  const msg = String(raw || "");
  if (/could not be completed|safety|policy|sensitive|audit|违规|审核/i.test(msg)) {
    return "标题或画面描述中的部分词汇触发了安全审核（例如“赌博/Gamble/暴力”等），微调一下用词再点重试即可。";
  }
  if (/timeout|timed out|ETIMEDOUT/i.test(msg)) {
    return "生图引擎排队超时，请稍等几秒再试一次。";
  }
  if (/credit|积分/i.test(msg)) {
    return "当前免费额度暂时繁忙，请稍后再试，或先复制提示词自己出图。";
  }
  return msg || "生图服务暂时开小差了，请稍后重试。";
}

/** 运行 dreamina-canvas CLI 并解析 JSON 输出。 */
function runDreamina(args) {
  return new Promise((resolve, reject) => {
    execFile(
      "dreamina-canvas",
      [...args, "--non-interactive", "--format", "json"],
      { windowsHide: true, maxBuffer: 20 * 1024 * 1024, timeout: 10 * 60 * 1000 },
      (err, stdout, stderr) => {
        const text = (stdout || "").trim();
        let parsed = null;
        try {
          const jsonLine = text.split(/\r?\n/).reverse().find((l) => l.trim().startsWith("{"));
          if (jsonLine) parsed = JSON.parse(jsonLine);
        } catch {
          // 忽略非 JSON 输出
        }
        if (err) {
          const msg = parsed?.error?.message || parsed?.error?.diagnostics?.[0]?.detail || stderr || err.message;
          reject(new Error(humanizeDreaminaError(msg)));
          return;
        }
        if (parsed && parsed.ok === false) {
          const msg = parsed.error?.message || parsed.error?.diagnostics?.[0]?.detail || "未知错误";
          reject(new Error(humanizeDreaminaError(msg)));
          return;
        }
        resolve(parsed ?? { raw: text });
      },
    );
  });
}

/** 将前端尺寸/比例映射为即梦 CLI 支持的标准比例。 */
function resolveRatio(ratio, size) {
  const r = String(ratio || "").trim();
  if (r === "2.35:1" || r === "21:9") return "21:9";
  if (["16:9", "4:3", "3:4", "1:1", "9:16", "2:3", "3:2"].includes(r)) return r;
  const s = String(size || "");
  if (s === "1024x1536") return "3:4";
  if (s === "1024x1024") return "1:1";
  return "16:9";
}

/** 从即梦节点 JSON 中递归寻找已生成的图片 resourceId。 */
function findGeneratedResourceId(obj, excludeIds = new Set()) {
  const found = [];
  const walk = (v) => {
    if (!v || typeof v !== "object") return;
    if (Array.isArray(v)) {
      for (const item of v) walk(item);
      return;
    }
    if (typeof v.resourceId === "string" && v.resourceId && !excludeIds.has(v.resourceId)) {
      found.push(v.resourceId);
    }
    if (typeof v.id === "string" && v.mediaType === "image" && !excludeIds.has(v.id)) {
      found.push(v.id);
    }
    for (const val of Object.values(v)) walk(val);
  };
  walk(obj);
  return found[0] || null;
}

/** 将 dataURL 写入临时文件并返回路径。 */
function saveDataUrlToTemp(dataUrl) {
  const m = String(dataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!m) throw new Error("参考图格式无效，需为 base64 图片");
  const ext = m[1].includes("png") ? "png" : m[1].includes("webp") ? "webp" : "jpg";
  const tmpPath = path.join(os.tmpdir(), `folio-ref-${crypto.randomUUID()}.${ext}`);
  fs.writeFileSync(tmpPath, Buffer.from(m[2], "base64"));
  return tmpPath;
}

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Private-Network", "true");
}

function sendJson(res, status, data) {
  setCors(res);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

async function handleGenerate(body) {
  const rawPrompt = String(body.prompt || "").trim();
  if (!rawPrompt) throw new Error("缺少生图提示词 prompt");

  const requestedModel = String(body.model || "seedream_5.0_lite").trim();
  const model = ALLOWED_FREE_MODELS.get(requestedModel) || "seedream_5.0_lite";
  const ratio = resolveRatio(body.ratio, body.size);
  const excludeResIds = new Set();

  let mode = "t2i";
  let prompt = rawPrompt;
  const extraArgs = [];
  let refTmpFile = null;

  // 若前端传了角色参考图，先上传为画布素材，再走 i2i 模式
  if (body.reference_image) {
    refTmpFile = saveDataUrlToTemp(body.reference_image);
    try {
      const up = await runDreamina([
        "resource",
        "upload",
        "--project-id",
        PROJECT_ID,
        "--file",
        refTmpFile,
        "--import-kind",
        "local_upload",
        "--type",
        "image",
      ]);
      const refResId = up?.data?.resourceId || up?.data?.resource?.resourceId || findGeneratedResourceId(up?.data);
      if (!refResId) throw new Error("参考图上传成功但未返回 resourceId");
      excludeResIds.add(refResId);
      mode = "i2i";
      extraArgs.push("--ref", `res:${refResId}`);
      if (body.edit_mode === "refine") {
        prompt = `严格保持参考图 {{res:${refResId}}} 的整体画面构图、人物外貌、主体质感与氛围不变，仅按照以下要求精准微调：${rawPrompt}。其余未提及部分完整保留原样，文字清晰锐利无错别字。`;
      } else {
        prompt = `参考图 {{res:${refResId}}} 的主体/人物外貌特征：${rawPrompt}`;
      }
    } finally {
      if (refTmpFile && fs.existsSync(refTmpFile)) fs.unlinkSync(refTmpFile);
    }
  }

  console.log(`[dreamina-bridge] 开始出图 model=${model} mode=${mode} ratio=${ratio} (硬锁 0 积分)`);

  // 核心调用：强制 --credit-ceiling 0，绝不意外扣费
  const created = await runDreamina([
    "node",
    "create",
    "image",
    "--project-id",
    PROJECT_ID,
    "--title",
    `folio-${Date.now()}`,
    "--mode",
    mode,
    "--model",
    model,
    "--resolution",
    "2K",
    "--ratio",
    ratio,
    "--count",
    "1",
    "--prompt",
    prompt,
    ...extraArgs,
    "--run",
    "--wait",
    "--credit-ceiling",
    "0",
  ]);

  const nodeId = created?.data?.nodeId || created?.data?.node?.nodeId;
  let resultResId = findGeneratedResourceId(created?.data, excludeResIds);
  if (!resultResId && nodeId) {
    const shown = await runDreamina(["node", "show", "--project-id", PROJECT_ID, "--node-id", nodeId]);
    resultResId = findGeneratedResourceId(shown?.data, excludeResIds);
  }
  if (!resultResId) {
    throw new Error("即梦已完成任务，但未在节点数据中解析出成品 resourceId");
  }

  // 下载成品图到临时目录，毫秒级无损感转为 WebP（体积缩小 10-15 倍），极速回传前端
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "folio-out-"));
  try {
    await runDreamina(["resource", "download", resultResId, "--project-id", PROJECT_ID, "-o", outDir]);
    const files = fs.readdirSync(outDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
    if (!files.length) throw new Error("成品图下载目录为空");
    const rawPath = path.join(outDir, files[0]);
    const rawSize = fs.statSync(rawPath).size;
    const { filePath, mime } = await compressToWebp(rawPath);
    const imgBuf = fs.readFileSync(filePath);
    console.log(`[dreamina-bridge] 出图成功 file=${files[0]} raw=${rawSize}B -> webp=${imgBuf.length}B (${Math.round((imgBuf.length / rawSize) * 100)}%)`);
    return {
      created: Math.floor(Date.now() / 1000),
      model,
      mode,
      ratio,
      data: [{ b64_json: imgBuf.toString("base64"), mime }],
    };
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    setCors(res);
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && (req.url === "/health" || req.url === "/v1/health")) {
    sendJson(res, 200, { ok: true, bridge: "dreamina-canvas", defaultModel: "seedream_5.0_lite", creditCeiling: 0, projectId: PROJECT_ID });
    return;
  }

  if (req.method === "POST" && req.url?.startsWith("/v1/images/generations")) {
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
      const result = await handleGenerate(body);
      sendJson(res, 200, result);
    } catch (e) {
      console.error("[dreamina-bridge] 失败:", e.message);
      sendJson(res, 500, { error: { message: e.message || "即梦本机桥接出图失败" } });
    }
    return;
  }

  sendJson(res, 404, { error: { message: "未找到接口，请调用 POST /v1/images/generations" } });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[dreamina-bridge] 已启动：http://127.0.0.1:${PORT}/v1`);
  console.log(`[dreamina-bridge] 默认模型：seedream_5.0_lite（2K · 0 积分硬锁）｜支持参考图 i2i`);
});
