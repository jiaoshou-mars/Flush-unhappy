# 冲走不开心

一个轻量级情绪释放 Web App：把不开心写下来，揉成纸团，丢进可爱的情绪马桶里冲走，最后得到一张可截图收藏的「不开心回收单」。

- 线上体验：http://jiaoshoumars.com/personal-project/Flush-unhappy/
- 当前版本：v1.0.0
- 技术栈：React + TypeScript + Vite + Tailwind CSS + Framer Motion

## 产品定位

「冲走不开心」不是情绪管理工具后台，而是一个带仪式感和轻游戏反馈的情绪出口。

核心体验链路：

1. 写下不开心，选择情绪分类。
2. 系统自动把内容揉成纸团。
3. 用户把纸团冲进马桶，可连续点击增强冲水反馈。
4. 生成一张带稀有度、净化等级、水压指数和回执编号的情绪净化报告。

## 1.0 功能范围

已包含：

- 固定标题与 slogan：
  - 标题：冲走不开心
  - slogan：写下你不被看见的坏情绪，及时冲走它
- 情绪输入与分类选择。
- 自动揉纸团动效。
- 可爱拟物马桶场景。
- 纸团从右下角手持位置抛入马桶的仪式动画。
- 连击冲水反馈与满级文案。
- 不开心回收单 / 情绪净化报告。
- 回执稀有度、净化等级、水压指数、回收编号。
- 外部图片优先、本地图片兜底的回执卡视觉。
- LocalStorage 本地记录保存。
- 移动端优先的单页体验。

1.0 暂不包含：

- 账号登录。
- 后端服务。
- 真实 AI 生成。
- 真实 AI 图片生成。
- 历史记录页。
- 系统级分享 API。
- 剪贴板或自动截图能力。

## 本地运行

```bash
cd app
npm install
npm run dev
```

默认本地地址：

```text
http://127.0.0.1:5173/
```

## 构建

```bash
cd app
npm run build
```

如需按当前线上子路径构建：

```bash
cd app
npm run build -- --base=/personal-project/Flush-unhappy/
```

## 项目结构

```text
app/                         # 前端应用
  public/assets/             # 马桶形象、回执图片兜底素材
  src/components/            # 页面和动效组件
  src/lib/                   # 文案、反馈、存储和类型逻辑
docs/                        # 产品说明、设计提示、技术交接和版本归档
资源素材/                     # Stitch 设计参考素材
```

## 版本记录

### v1.0.0

1.0 稳定版本，完成从情绪输入、揉纸团、马桶冲水到回执卡生成的完整 MVP 链路。

重点内容：

- 完成移动端优先的三步主流程。
- 接入 Stitch 产出的可爱马桶形象与拟物视觉方向。
- 优化纸团拟物感、抛物线入池和冲水爽感。
- 优化回执页为轻游戏结算卡，增强截图收藏与分享欲。
- 修复 HTTP 环境下 `crypto.randomUUID()` 不可用导致无法进入回执页的问题。
- 页面 title 和 favicon 已品牌化。
- 线上 1.0 已部署并归档。

## 后续版本更新规则

从 1.0 之后，所有迭代按 `v主版本.次版本.修订版本` 管理：

- `v1.1.0`：体验或功能型迭代，例如接入图片/文案服务、优化分享能力、增加历史记录等。
- `v1.0.x`：仅用于 1.0 范围内的小修复。
- 每次版本更新需要同步更新本 README 的「版本记录」。
- 重要产品决策、设计交接和技术方案继续沉淀在 `docs/` 下。

## 安全与公开仓库说明

公开仓库只保留源代码、产品文档、设计参考和可公开素材。

不会提交：

- 私钥、Token、口令和 `.env` 文件。
- 云服务器 IP、SSH 用户、私钥路径、Nginx 绝对路径等运维细节。
- `node_modules/`、`app/dist/`、压缩包和临时部署文件。

## 相关文档

- [产品任务与需求文档](docs/project-brief-and-task-plan.md)
- [修改历史](docs/change-history.md)
- [进度交接](docs/progress-handoff.md)
- [1.0 版本归档](docs/release-archive/v1.0-release-archive.md)
- [内容与图片服务接入方案](docs/technical-handoff/content-and-image-provider-plan.md)
