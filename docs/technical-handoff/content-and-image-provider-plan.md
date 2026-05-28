# 内容库与图片库接入方案

## 目标

当前 MVP 已用本地模板模拟「马桶君 tips」「金句」「插画卡」等内容。后续如果由研发同学接入真实文案库、图片库或 AI 生成能力，建议沿用现有 provider 思路，不直接改页面组件。

## 当前入口

核心文件：

- `app/src/lib/contentProviders.ts`
- `app/src/lib/feedback.ts`
- `app/src/lib/types.ts`
- `app/src/components/FeedbackReceipt.tsx`

当前页面依赖链路：

```text
FeedbackReceipt ← FlushRecord.tipsCard ← createTipsCard() ← contentProviders.ts
```

因此后续接入新内容时，优先改 `contentProviders.ts` 和 `feedback.ts`，不要让组件直接请求接口。

## 建议数据结构

### 文案库

```ts
export type QuoteItem = {
  id: string
  category: string
  text: string
  tone: 'funny' | 'healing' | 'absurd'
  weight?: number
}

export type ToiletLetterTemplate = {
  id: string
  category?: string
  template: string
  tone: 'funny' | 'healing' | 'absurd'
  variables: Array<'content' | 'category'>
}
```

### 图片库

```ts
export type ReceiptImageItem = {
  id: string
  title: string
  body: string
  accent: string
  imageUrl: string
  category?: string
  rarity?: 'normal' | 'shiny' | 'hidden'
  alt: string
}
```

## 接入方式优先级

### 方案 A：本地 JSON 静态库

适合 1.0 版本，最稳定。

```text
app/src/data/quotes.json
app/src/data/toiletLetters.json
app/src/data/receiptImages.json
```

优点：
- 不依赖网络。
- 构建后可直接部署静态站。
- 审核和调文案成本低。

### 方案 B：远程 CDN JSON

适合后续频繁更新内容但不想发版。

```text
GET https://cdn.example.com/flush-unhappy/quotes.json
GET https://cdn.example.com/flush-unhappy/images.json
```

建议：
- 首屏流程仍使用本地 fallback。
- 远程内容加载失败时回退本地库。
- CDN JSON 需要版本号，例如 `content-v1.json`。

### 方案 C：后端内容服务

适合有账号、AB 测试、审核后台后再做。

```text
GET /api/receipt-content?category=工作&rarity=shiny
```

建议返回：

```ts
{
  tipsCard: TipsCard
  receiptImage?: ReceiptImageItem
  experimentId?: string
}
```

### 方案 D：AI 生成

适合 1.0 后增强，不建议首版强依赖。

建议流程：
1. 前端提交用户输入、分类和冲水次数。
2. 后端做安全过滤和 prompt 组装。
3. AI 返回 summary / tips / imagePrompt。
4. 后端缓存结果，前端只消费结构化 JSON。

不要让前端直接持有 AI API Key。

## 图片资源建议

当前 1.0 可先维护以下类型：

- 马桶君主形象：`public/assets/stitch-toilet-mascot.png`
- 回执卡背景纹理：纸张、贴纸、泡泡、票据边框
- 分类贴纸图标：工作、感情、焦虑、烦、社交电量、其他
- 稀有度视觉：普通、闪光、隐藏彩蛋

命名建议：

```text
public/assets/mascot/toilet-main.png
public/assets/receipt/bg-normal.png
public/assets/receipt/bg-shiny.png
public/assets/receipt/bg-hidden.png
public/assets/stickers/work.png
```

## 研发改造建议

1. 在 `app/src/lib/types.ts` 扩展 `TipsCard`：增加 `imageUrl?`、`alt?`、`source?`。
2. 在 `app/src/lib/contentProviders.ts` 把本地数组替换为可导入 JSON 的数据源。
3. 在 `createTipsCard()` 内做：分类筛选 → 稀有度筛选 → 权重随机 → fallback。
4. 在 `FeedbackReceipt.tsx` 中仅根据 `tipsCard.imageUrl` 决定是否展示真实图片，不直接关心内容来源。
5. 所有远程内容都必须有本地 fallback，保证静态 MVP 可用。

## 1.0 建议边界

- 做本地 JSON 文案库和图片库即可。
- 不接账号。
- 不接 AI API。
- 不做真实分享 API。
- 不做内容后台。

1.0 的目标是：让回执卡足够好玩、足够想截图，而不是先做复杂内容平台。

## 2026-05-25：免费图库调研与 1.0 处理结论

### 调研结论

- Pexels：官方 license 页面可访问；可免费使用，允许商业用途，不强制署名；可作为后续素材候选，但 1.0 不建议依赖外链，建议下载后本地托管并保留来源记录。
- Unsplash：官方 license 页面可访问；可免费用于商业/非商业项目，不强制署名；禁止把图片作为独立素材售卖或聚合成竞品图库。可作为后续素材候选，同样建议本地托管。
- Pixabay：官方 license summary 页面在当前环境触发 Cloudflare 安全验证，自动化无法稳定读取；不建议作为 1.0 自动依赖。
- CC0 图片网（cc0.cn）：首页声明免费、可商业用途，但本次未能从首页直接核实完整授权条款、署名要求和限制；后续使用前需要人工核对具体条款和单图授权。

### 1.0 决策

1.0 不使用任何外链图片，改为本地自托管 SVG 插画兜底：

- pp/public/assets/receipt/receipt-sky.svg
- pp/public/assets/receipt/receipt-sunset.svg
- pp/public/assets/receipt/receipt-sea.svg

所有 TipsCard 类型均支持 imageUrl / imageAlt，并由 createTipsCard() 保证 quote / illustration / letter 三类回执都有本地图片兜底，避免线上裂图。

### 后续建议

如需引入真实免费图库素材，建议流程：

1. 由设计/研发从 Pexels 或 Unsplash 手动筛选 10-30 张适合情绪治愈风格的图片。
2. 下载原图或压缩图后放入 public/assets/receipt/，不要线上直链。
3. 建立 docs/asset-licenses/receipt-images.md，记录图片来源 URL、作者、下载日期、授权页面。
4. 在 contentProviders.ts 中新增图片条目，关联 imageUrl 和 imageAlt。
5. 每次上线前检查本地资源存在，避免空图或裂图。
## 2026-05-26：图片来源与兜底实现更新

### 当前 1.0 实现

- `localIllustrationPool` 已支持 `imageUrl`、`imageAlt`、`fallbackImageUrl`。
- 当前优先接入 Unsplash 静态图片 URL，用于提升回执卡的新鲜感和惊喜感。
- 本地兜底图片放在 `app/public/assets/receipt/`，包括 `receipt-sky.svg`、`receipt-sunset.svg`、`receipt-sea.svg`。
- `FeedbackReceipt` 组件层也配置了默认外部图和默认本地兜底，即使后续旧数据缺少图片字段，也不会出现空图或裂图。
- 主视觉使用 CSS 多层 `background-image`：外部图层在上，本地图层和渐变底色在下，外链失败时浏览器不会显示 broken image 图标。

### 免费素材来源建议

- Unsplash：当前已用于 1.0 静态外部图；可商用、署名非强制，但不应批量复制构建竞争性图库。
- Pexels：可作为下一批外部图片清单来源；通常允许免费商用、署名非强制，正式批量接入前建议复核 API/素材条款。
- Pixabay：访问时可能触发安全验证，不建议作为 1.0 自动外链依赖。
- CC0.cn：可作为候选中文素材站，但具体素材进入项目库前需人工确认授权页面和下载来源。

### 后续替换方式

后续研发可把 `localIllustrationPool` 替换为远程 JSON、CDN 配置、后端内容服务或 AI 生图服务。只要继续返回 `imageUrl`、`imageAlt`、`fallbackImageUrl` 三个字段，现有回执组件无需大改。
## 2026-05-26：真实图片渲染策略修正

### 修正原因

CSS 多层背景不适合承担当前回执主图的可验证加载逻辑；用户实际看到的仍像空图占位。回执主图现改为真实 `<img>` 渲染，以保证图片可见性和可验证性。

### 当前策略

- 本地真实 JPG 立即显示，保证每次回执都有真实照片。
- Unsplash 外部图通过预加载成功后覆盖本地图片，实现「外部优先」。
- 外链失败时仍显示本地 JPG，不出现裂图或空 icon。
- 后续替换 provider 时继续返回 `imageUrl`、`imageAlt`、`fallbackImageUrl` 即可。