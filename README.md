# Smart Assistant Widget

一个基于 Vue 3 + TypeScript 的智能助手插件示例，目标是以 Web Component 的形式嵌入任意网页，同时具备以下能力：

- 使用 `defineCustomElement` + `Shadow DOM` 做 DOM 和 CSS 隔离
- 支持作为独立脚本挂载到任意宿主页面
- 支持聊天输入和 mock 流式输出
- 采用可扩展架构，方便后续替换为真实模型接口

## 1. 技术方案

核心选择：

- 框架：Vue 3
- 语言：TypeScript
- 构建：Vite Library Mode
- 隔离方案：Vue Custom Element（Web Component）+ Shadow DOM

为什么这样选：

- `Shadow DOM` 可以天然隔离宿主页面的样式污染
- Web Component 能让你的插件通过一个自定义标签直接嵌入任意页面
- Vue 负责组件开发体验，后续扩展状态管理、UI、网络层都更顺手

## 2. 目录结构

```txt
src/
  demo.ts                         # 本地宿主页演示
  lib/
    index.ts                      # 对外注册与挂载 API
    types.ts                      # 类型定义
    services/
      mockStream.ts               # mock 流式输出服务
    composables/
      useChat.ts                  # 聊天状态管理
    components/
      SmartAssistant.ce.vue       # Web Component 根组件
```

## 3. 本地启动

先安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

打开浏览器访问 Vite 本地地址，即可看到宿主页嵌入效果。

## 4. 打包

```bash
npm run build
```

输出目录为 `dist/`，会生成：

- `smart-assistant-widget.es.js`
- `smart-assistant-widget.iife.js`

如果你的目标是嵌入第三方网页，通常优先用 `iife` 版本。

## 5. 嵌入任意网页

### 方式 A：直接引入打包后的脚本

```html
<script src="./dist/smart-assistant-widget.iife.js"></script>
<div id="assistant-root"></div>
<script>
  SmartAssistantWidget.mountSmartAssistant({
    container: '#assistant-root',
    title: '客服助手',
    greeting: '你好，我可以帮助你解答当前页面的问题。',
    placeholder: '请输入你的问题',
  });
</script>
```

### 方式 B：手动写标签

```html
<script src="./dist/smart-assistant-widget.iife.js"></script>
<script>
  SmartAssistantWidget.registerSmartAssistant();
</script>

<smart-assistant-widget
  title="客服助手"
  greeting="你好，我是嵌入页面中的智能助手。"
  placeholder="请输入内容"
></smart-assistant-widget>
```

## 6. 当前的流式 mock 设计

`src/lib/services/mockStream.ts` 里使用 `AsyncGenerator` 模拟服务端逐片返回内容：

- 每隔一段时间返回一个 `chunk`
- 最后返回一个 `done`
- UI 层只关心“不断收到片段并拼接”

这样后续替换成真实接口会非常顺：

- 如果你接 `fetch + ReadableStream`，保持输出 chunk 即可
- 如果你接 `SSE`，把每次事件映射为 chunk 即可
- 如果你接 `WebSocket`，把每次消息映射为 chunk 即可

## 7. 后续接真实接口的建议

推荐把 `mockStream.ts` 抽象成统一聊天服务接口，例如：

```ts
export interface ChatStreamService {
  stream(
    input: string,
  ): AsyncGenerator<{ type: 'chunk' | 'done'; content?: string }>;
}
```

然后：

- 开发环境使用 `MockChatStreamService`
- 生产环境切换到 `SseChatStreamService` 或 `FetchStreamChatService`

这样可以做到：

- UI 代码不变
- 状态管理不变
- 只替换数据源实现

## 8. 架构建议

推荐分三层：

1. 表现层：Vue 组件，只负责展示和事件交互
2. 应用层：`useChat`，负责消息状态、发送逻辑、pending 状态
3. 基础设施层：`mockStream` 或未来的真实接口实现

这样做的好处：

- 流式协议切换成本低
- 更容易测试
- 后续要加“会话记录”“快捷问题”“多主题”“鉴权 token”时不会挤在一个组件里

## 9. 这套方案的隔离边界

已经隔离：

- 组件 DOM 结构
- 大部分 CSS
- 宿主页字体、按钮、段落等全局样式污染

仍需注意：

- 浏览器层面的全局能力，比如 `window`、网络请求、全局事件，仍然是共享的
- 如果未来要更强隔离，比如 JS 运行时隔离，可以考虑 iframe，但开发复杂度会更高

## 10. 为什么不直接用 iframe

iframe 的隔离更强，但代价也更高：

- 通信更复杂
- 高度自适应更麻烦
- 样式协同更不自然
- SEO 和页面集成感更弱

对于“页面内嵌的智能助手面板”这类场景，Web Component 通常是更平衡的选择。
