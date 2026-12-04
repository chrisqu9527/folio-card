---
name: viral-cover
description: >
  FOLIO 全平台爆款封面制作技能（与网站 src/lib/studio/ 共用同一份原型、平台尺寸、安全区与纯净提示词规则）。
  当用户要求制作 B站（16:9/4:3/3:4）、小红书（3:4）、抖音（3:4/4:3）、视频号（3:4/4:3）、
  YouTube（16:9）或公众号（2.35:1）爆款封面，或需要生成纯净封面提示词与红绿灯体检时使用。
---

# FOLIO 爆款封面（`viral-cover`）

本 Skill 直接读取仓库内 `src/lib/studio/`（`archetypes.ts`、`sizes.ts`、`prompt.ts`、`audit.ts`），与 `cover.chrisqulab.com/studio` **100% 同源**，确保对话与网站产出的构图原型、安全区和提示词完全一致。

## 命令行直调（与网站共用同一套逻辑）

在本仓库根目录执行（需 Node 22+）：

```bash
# 查看全部 5 大爆款原型与 10 种平台尺寸
node --experimental-strip-types skills/viral-cover/scripts/cover.mjs --list

# 生成单张纯净封面提示词（绝不含统计数字、频道名、双句号）
node --experimental-strip-types skills/viral-cover/scripts/cover.mjs \
  --scene bili43 \
  --archetype closeup \
  --subject "戴黑框眼镜的主讲人神情凝重直视镜头" \
  --title "只剩 24 个月" \
  --style "电影级纪实光影"

# 若用户附带了角色参考图，追加 --char-ref
node --experimental-strip-types skills/viral-cover/scripts/cover.mjs \
  --scene bili \
  --archetype spectacle \
  --subject "风雨洞庭湖孤楼与极小青衫背影" \
  --title "跌落谷底" \
  --char-ref

# 跑 200px 红绿灯体检（加 --all-sizes 可一次体检本平台全部尺寸安全区）
node --experimental-strip-types skills/viral-cover/scripts/cover.mjs \
  --audit --all-sizes \
  --scene bili \
  --archetype spectacle \
  --title "跌落谷底"

# 已有底图时加 --has-image（或 --image-tone dark|light 说明底图明暗）；
# 不加则按“还没放底图”体检，画面主视觉亮黄灯。命令行读不到真实像素，对比度按预设配色估算。
```

## 标准交互流程（两步确认 → 直接出图）

1. **确认卡 1（选原型 + 挑短标题）**：读完用户的一句话故事，按目标平台推荐 2 个最适配的实证原型（贴脸情绪特写 / 电影奇观大片 / 证据图表地图 / 50-50 对比分屏 / 极简大字报）并给出 3 个不复读原标题的短文案（严控字数红线）。
2. **确认卡 2（5 行大白话蓝图）**：用人话确认主体占比、动作道具、光影对比、文字位置与右下角安全区避让。
3. **直接生成与多尺寸重排**：
   - 生图模型每次只专注生成**当前一张最稳的尺寸**（绝不让生图接口在一张图里画三个比例）；
   - 如需 B站 `16:9 / 4:3 / 3:4` 或抖音/视频号 `3:4 / 4:3` 全套尺寸，优先生成无字底图，再交由 `cover.chrisqulab.com/studio` 或代码排版引擎一键重排导出全部尺寸并做 200px 手机红绿灯体检。
