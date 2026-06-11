# 项目经历提炼：Smart Assistant Widget

## 简历版

**可嵌入式智能助手组件 | Vue 3 / TypeScript / Vite / Web Component / Express**

独立设计并实现一套可嵌入任意网页的 AI 助手组件，将 Vue 组件通过 `defineCustomElement` 封装为 Web Component，并使用 Shadow DOM 隔离组件 DOM 与样式，降低对宿主页面的侵入。前端支持悬浮小球、协作浮层、沉浸式面板三种交互形态，实现拖拽定位、流式回答、多 Agent 并行展示和会话历史管理；服务端基于 Express 输出 NDJSON 流式数据，前端通过 `ReadableStream` 按行解析并增量渲染。项目最终支持 ES Module 与 IIFE 两种构建产物，既可在现代工程中引入，也可通过普通 `<script>` 快速接入第三方页面。

## 可写进简历的要点

- 负责组件整体架构设计，将展示层、聊天状态层、流式协议层和服务端 mock 层拆分，提升后续接入真实模型接口的可维护性。
- 使用 Vue Custom Element + Shadow DOM 实现组件封装，解决嵌入第三方页面时样式污染、DOM 冲突和接入方式不统一的问题。
- 设计 `StreamChunk` 流式协议，前端基于 `fetch` + `ReadableStream` + `TextDecoder` 实现 NDJSON 增量解析，支持回答内容实时上屏。
- 实现多 Agent 并行回答展示，同一条 assistant 消息下按 `agentId` 聚合分片，分别维护内容、完成态和卡片渲染。
- 基于 `localStorage` 实现会话历史、最近会话恢复、新建对话和历史切换，并加入数据校验与异常兜底，避免脏数据影响组件可用性。
- 使用 Vite Library Mode 输出 ES/IIFE 双格式产物，提供 `registerSmartAssistant` 和 `mountSmartAssistant` 两种接入 API。

## 面试讲法

这个项目不是单纯做一个聊天框，而是围绕“AI 助手怎么低成本嵌入现有业务页面”来设计。我把它封装成 Web Component，让业务方可以通过一行自定义标签或一个挂载 API 接入；组件内部用 Shadow DOM 做样式隔离，避免被宿主页的全局 CSS 影响。

在数据层，我没有让 UI 直接依赖某个具体接口，而是抽了一层流式协议。服务端每次返回带 `type`、`agentId`、`field`、`content` 的 NDJSON 事件，前端用 `ReadableStream` 持续读取并解析，每收到一个 chunk 就更新对应 Agent 的卡片。这样后续无论接 OpenAI 风格的流式接口、SSE，还是公司内部 AI 网关，UI 层都不需要大改。

交互上我做了三种形态：初始是右下角悬浮入口，点开后是可拖拽协作面板，适合边看页面边问；如果回答比较长，可以切到沉浸式。这个设计是为了兼顾“低打扰”和“深度阅读”两类场景。

## 难点

- **第三方页面隔离问题**：组件需要嵌入任意宿主页，宿主页面可能存在全局 reset、按钮样式、字体样式等污染。解决方式是使用 Web Component + Shadow DOM，将组件结构和样式封装起来，并通过对外 API 控制接入边界。
- **流式数据解析问题**：网络分片不一定按 JSON 行完整返回，所以前端不能简单 `JSON.parse` 每次 reader 读到的数据。实现时保留 `buffer`，用换行拆分完整事件，残留部分等下一次分片继续拼接。
- **多 Agent 状态聚合问题**：同一次回答可能同时返回多个 Agent 的分片，不能混成一段文本。项目通过 `agentId` 找到或创建对应 answer，将 chunk 增量追加到对应卡片，并在收到单个 Agent 的 `done` 后独立关闭 streaming 状态。
- **组件形态切换与布局稳定性**：悬浮、协作、沉浸三种状态的尺寸、滚动、拖拽边界和移动端适配不同。实现中通过 mode 状态驱动布局，并在窗口 resize、模式切换、消息变化时重新校正位置和滚动。
- **本地历史可靠性**：`localStorage` 数据可能被用户手动修改或来自旧版本结构。项目在读取历史时做了 normalize 和过滤，异常时直接降级为空会话，保证组件不会因为历史数据损坏而崩溃。

## 亮点

- **产品化接入思路**：不是把 AI 能力写死在业务页里，而是做成可注册、可挂载、可打包分发的独立组件。
- **协议驱动 UI**：UI 只消费统一 `StreamChunk`，后端实现可以从 mock 平滑替换为真实模型、SSE 或 AI 网关。
- **多 Agent 并行展示**：相比单路聊天流，项目支持多个 Agent 同步输出，并在同一次问答中保留结构化对比视图。
- **完整工程闭环**：包含 demo 宿主页、组件库构建、本地流式服务、类型检查、lint/format 和嵌入示例。
- **体验完整度较高**：包含悬浮入口、模式切换、拖拽、历史会话、快捷问题、生成态、移动端适配等真实产品会需要的细节。

## 项目复盘回答模板

**为什么用 Web Component 而不是普通 Vue 组件？**

因为目标是嵌入任意页面，不一定要求宿主项目也是 Vue。Web Component 是浏览器原生组件模型，接入方可以通过 `<smart-assistant-widget>` 使用；Shadow DOM 还能解决大部分样式污染问题，更适合插件化分发。

**为什么不用 iframe？**

iframe 隔离更强，但通信、尺寸自适应、样式协同和用户体验成本更高。这个项目的核心诉求是页面内助手，Web Component 在隔离能力和接入体验之间更平衡。如果未来涉及强安全隔离或运行时隔离，再考虑 iframe。

**流式响应怎么做的？**

服务端设置 `application/x-ndjson`，不断写入一行一条 JSON 事件。前端用 `response.body.getReader()` 持续读取二进制分片，再用 `TextDecoder` 解码，用 buffer 处理半包，最终把完整 JSON 行 yield 给上层消费。

**多 Agent 如何避免内容串流？**

每个 chunk 都带 `agentId`。前端收到 chunk 后，先在当前 assistant 消息里查找对应 answer，没有就创建，有就追加内容。完成事件也按 `agentId` 独立更新，所以不同 Agent 的内容和 loading 状态互不影响。

**后续接真实模型怎么改？**

优先不动组件和 `useChat`，只替换协议层或服务端。只要真实接口能转换成 `{ type, agentId, agentName, field, content }` 这类事件，前端就能继续复用现有渲染和状态逻辑。

## 可以继续优化

- 增加取消生成、重试、错误事件和超时处理。
- 对长会话做分页或虚拟列表，减少消息多时的 DOM 压力。
- 增加单元测试覆盖流式解析、会话 normalize 和多 Agent 聚合逻辑。
- 引入真实 AI 网关，补充鉴权、租户、模型参数和来源引用展示。
