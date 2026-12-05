import { createFileRoute } from "@tanstack/react-router";

/**
 * 同源生图代理接口：POST /api/generate
 * 前端只请求同源 HTTPS 接口，避免混合内容拦截，也绝不暴露上游生图地址或密钥。
 * 上游地址由 Cloudflare Workers 密钥/环境变量 IMAGE_API_BASE 控制：
 * - 内测期可指向本机 0 积分即梦隧道（https://*.trycloudflare.com/v1）；
 * - 正式期无缝切换为火山引擎/第三方官方按量 API，前端零改动。
 */
function jsonResp(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const Route = createFileRoute("/api/generate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const base = (process.env.IMAGE_API_BASE || "").trim().replace(/\/+$/, "");
        if (!base) {
          return jsonResp({ error: { message: "站内一键生图服务尚未开启，请先复制下方提示词自己出图。" } }, 503);
        }

        let body: { prompt?: string; size?: string; ratio?: string; reference_image?: string; edit_mode?: string };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return jsonResp({ error: { message: "请求体格式无效" } }, 400);
        }

        const prompt = String(body.prompt || "").trim().slice(0, 2000);
        if (!prompt) {
          return jsonResp({ error: { message: "缺少画面提示词" } }, 400);
        }

        const headers: Record<string, string> = { "Content-Type": "application/json" };
        const key = (process.env.IMAGE_API_KEY || "").trim();
        if (key) headers.Authorization = `Bearer ${key}`;

        const payload: Record<string, unknown> = {
          model: (process.env.IMAGE_API_MODEL || "seedream_5.0_lite").trim(),
          prompt,
          size: body.size || "1536x1024",
          ratio: body.ratio || "16:9",
          n: 1,
        };
        if (body.reference_image && typeof body.reference_image === "string") {
          payload.reference_image = body.reference_image;
        }
        if (body.edit_mode === "refine") {
          payload.edit_mode = "refine";
        }

        try {
          const upstream = await fetch(`${base}/images/generations`, {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
          });
          const text = await upstream.text();
          // 拦截上游偶发的非 JSON 错误页（例如隧道短暂抖动返回 HTML 502）
          if (!text.trim().startsWith("{")) {
            return jsonResp({ error: { message: "生图引擎短暂繁忙，请再点一次「重新生成」。" } }, 502);
          }
          return new Response(text, {
            status: upstream.status,
            headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
          });
        } catch {
          return jsonResp({ error: { message: "生图引擎当前未在线，请稍后重试或使用「复制提示词自己出图」。" } }, 502);
        }
      },
    },
  },
});
