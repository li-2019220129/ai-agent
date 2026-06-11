# Smart Assistant Widget

一个基于 Vue 3 + TypeScript + Vite Library Mode 的智能助手组件。项目将助手封装为 Web Component，支持以脚本或自定义标签的方式嵌入任意宿主页面，并通过 Shadow DOM 隔离组件结构与样式。

当前版本已经从单路 mock 对话扩展为本地 Express 服务端 + `fetch` ReadableStream + NDJSON 协议的双 Agent 流式输出示例，适合用来展示“可嵌入 AI 助手”的完整前端工程能力。

## 核心能力

- Web Component 封装：使用 `defineCustomElement` 输出 `<smart-assistant-widget>`，降低第三方页面接入成本。
- 样式隔离：通过 Shadow DOM 隔离组件 DOM 和 CSS，减少宿主页面全局样式污染。
- 多形态交互：支持悬浮小球、协作浮层、沉浸式面板三种状态，并支持协作浮层拖拽。
- 流式响应：前端使用 `ReadableStream` 逐行解析 NDJSON，服务端按字符分片返回，模拟大模型实时生成。
- 多 Agent 展示：同一次用户提问下支持多个 Agent 并行输出，每个 Agent 独立卡片、独立完成态。
- 会话历史：基于 `localStorage` 保存最近会话，支持历史列表、切换会话和新建对话。
- 库模式构建：输出 ES Module 和 IIFE 两种产物，兼顾工程化引入和普通网页脚本接入。

## 技术栈

- 前端：Vue 3、TypeScript、Vite、Vue Custom Element
- 服务端：Express、NDJSON 流式响应
- 工程化：ESLint、Prettier、vue-tsc、Vite Library Mode

## 目录结构

```txt
.
├─ server/
│  └─ index.js                         # 本地流式聊天服务，返回 NDJSON chunk
├─ src/
│  ├─ demo.ts                          # 本地宿主页演示
│  └─ lib/
│     ├─ index.ts                      # 对外注册与挂载 API
│     ├─ types.ts                      # 组件、消息、流式协议类型
│     ├─ components/
│     │  └─ SmartAssistant.ce.vue      # Web Component 根组件
│     ├─ composables/
│     │  └─ useChat.ts                 # 消息发送、流式拼接、会话历史
│     ├─ services/
│     │  ├─ chatStream.ts              # fetch + ReadableStream 协议解析
│     │  └─ mockStream.ts              # 早期纯前端 mock 流式服务
│     └─ utils/
│        └─ id.ts                      # 简单 ID 生成
├─ docs/
│  └─ project-experience.md            # 简历/面试项目经历提炼
└─ dist/                               # 构建产物
```

## 本地运行

安装依赖：

```bash
npm install
```

同时启动前端和本地服务端：

```bash
npm run dev
```

默认会启动：

- Vite 前端开发服务：通常为 `http://localhost:5173`
- Express 流式接口服务：`http://localhost:3001`

Vite 已配置 `/api` 代理到本地 Express 服务，因此前端会请求 `/api/chat`。

## 常用脚本

```bash
npm run dev          # 同时启动前端和服务端
npm run dev:client   # 只启动 Vite
npm run dev:server   # 只启动 Express 流式服务
npm run typecheck    # TypeScript 类型检查
npm run lint         # ESLint 检查
npm run format       # Prettier 格式化
npm run build        # 构建库产物
```

## 构建与接入

执行：

```bash
npm run build
```

输出：

- `dist/smart-assistant-widget.es.js`
- `dist/smart-assistant-widget.iife.js`

### 方式 A：调用挂载 API

```html
<script src="./dist/smart-assistant-widget.iife.js"></script>
<div id="assistant-root"></div>
<script>
  SmartAssistantWidget.mountSmartAssistant({
    container: '#assistant-root',
    title: '站内智能助手',
    greeting: '你好，我可以帮助你解答当前页面的问题。',
    placeholder: '请输入你的问题',
  });
</script>
```

### 方式 B：使用自定义标签

```html
<script src="./dist/smart-assistant-widget.iife.js"></script>
<script>
  SmartAssistantWidget.registerSmartAssistant();
</script>

<smart-assistant-widget
  title="站内智能助手"
  greeting="你好，我是嵌入页面中的智能助手。"
  placeholder="请输入内容"
></smart-assistant-widget>
```

## 流式协议

服务端使用 `application/x-ndjson` 返回逐行 JSON，每一行都是一个事件：

```json
{"type":"chunk","agentId":"planner","agentName":"Agent 1","field":"content","content":"你"}
{"type":"done","agentId":"planner","agentName":"Agent 1"}
{"type":"done"}
```

前端在 `src/lib/services/chatStream.ts` 中读取 `response.body.getReader()`，用 `TextDecoder` 解码并按换行切分，再把每个事件交给 `useChat` 更新对应 Agent 卡片。

这种设计的好处是 UI 不关心底层来自 mock、SSE、Fetch Stream 还是网关聚合，只需要消费统一的 `StreamChunk` 事件。

## 架构分层

1. 表现层：`SmartAssistant.ce.vue` 负责组件状态、布局、拖拽、模式切换和消息渲染。
2. 应用层：`useChat.ts` 负责发送消息、消费流式事件、维护 pending 状态、管理会话历史。
3. 协议层：`chatStream.ts` 负责网络请求和 NDJSON 解析，向上暴露 `AsyncGenerator<StreamChunk>`。
4. 服务层：`server/index.js` 模拟多 Agent 的分片输出，后续可替换为真实模型服务或 AI 网关。

## 后续可扩展方向

- 接入真实大模型接口，将本地 mock Agent 替换为真实并发请求。
- 增加 `AbortController`，支持中断生成。
- 引入鉴权参数、租户参数和请求上下文，支持真实业务页面接入。
- 将历史会话从 `localStorage` 升级到后端持久化。
- 为流式协议补充来源引用、token 用量、耗时、错误事件等字段。
