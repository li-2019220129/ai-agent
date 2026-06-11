# 从 0 到 1 做一个可嵌入式智能助手组件：Vue 3、Web Component 与流式多 Agent UI 实践

在很多业务系统里，AI 助手不应该只是一个独立聊天页面。更常见的诉求是：用户正在浏览某个页面、处理某个任务、查看某份数据时，希望助手能直接出现在当前上下文里，随时回答、解释、总结，甚至给出下一步操作建议。

这个项目就是围绕这个目标做的一次完整实践：用 Vue 3 + TypeScript + Vite Library Mode 实现一个可嵌入任意网页的智能助手组件，并把它封装成 Web Component。组件本身支持右下角悬浮入口、协作浮层、沉浸式面板三种形态；通信层使用 `fetch` + `ReadableStream` 解析服务端返回的 NDJSON 流；展示层支持多个 Agent 同时输出；本地还实现了会话历史、历史切换和新建会话。

这篇文章会从设计目标、工程架构、核心实现、流式协议和可扩展性几个角度，完整复盘这个项目。

## 一、项目目标：不是聊天框，而是可嵌入的 AI 助手

普通聊天框的实现并不复杂：输入框、消息列表、发送按钮，再接一个接口就能跑起来。但如果目标变成“嵌入任意第三方页面”，问题会立刻变多。

首先，宿主页可能不是 Vue 项目，也可能已经有自己的全局 CSS reset、按钮样式、字体系统和布局规则。如果我们直接暴露一个普通 Vue 组件，让宿主工程引入并渲染，就会遇到框架耦合和样式污染问题。

其次，AI 助手是一种强交互组件。它不是简单展示内容，而是需要悬浮、展开、拖拽、输入、滚动、切换面板、保存历史，还要在回答生成过程中实时更新 UI。组件如果侵入宿主页布局，用户体验会很不稳定。

所以这个项目一开始就确定了几个目标：

1. **低成本接入**：既能通过 JS API 挂载，也能通过自定义标签使用。
2. **样式隔离**：组件样式不被宿主页污染，也不污染宿主页。
3. **多形态体验**：支持轻量入口、协作浮层和沉浸式阅读。
4. **流式输出**：回答不是一次性返回，而是逐步生成、实时上屏。
5. **多 Agent 展示**：同一次提问下，可以展示多个 Agent 的并行回答。
6. **可替换协议层**：后续能从 mock 服务平滑切到真实大模型或 AI 网关。

最终的技术选型是：

```txt
Vue 3 + TypeScript
Vite Library Mode
Vue Custom Element / Web Component
Shadow DOM
Express
fetch + ReadableStream + NDJSON
localStorage
```

## 二、整体架构

项目目录比较清晰，主要分成四层：

```txt
server/
  index.js                         # 本地 Express 流式服务

src/
  demo.ts                          # 本地宿主页 demo
  lib/
    index.ts                       # 对外注册与挂载 API
    types.ts                       # 消息、流协议、挂载参数类型
    components/
      SmartAssistant.ce.vue        # Web Component 根组件
    composables/
      useChat.ts                   # 聊天状态、发送消息、会话历史
    services/
      chatStream.ts                # fetch + ReadableStream 协议解析
      mockStream.ts                # 早期前端 mock 流服务
    utils/
      id.ts                        # 简单 ID 生成
      runtimeSandbox.ts            # 运行时资源清理封装
```

这几个模块的职责边界是：

| 模块 | 职责 |
| --- | --- |
| `SmartAssistant.ce.vue` | 负责 UI、模式切换、拖拽、输入、消息渲染 |
| `useChat.ts` | 负责消息状态、发送流程、多 Agent 聚合、历史会话 |
| `chatStream.ts` | 负责网络请求和 NDJSON 流解析 |
| `server/index.js` | 模拟后端流式输出，多 Agent 交错返回 |
| `index.ts` | 对外暴露注册和挂载能力 |

这样的拆分有一个好处：UI 不直接依赖具体接口，接口也不关心 UI 怎么展示。只要协议层继续产出统一的 `StreamChunk` 事件，组件上层就能稳定消费。

## 三、为什么用 Web Component

这个项目最关键的工程决策，是把 Vue 组件封装成 Web Component。

在 `vite.config.ts` 中，项目开启了 Vue Custom Element 支持：

```ts
vue({
  customElement: /\.ce\.vue$/,
})
```

也就是说，像 `SmartAssistant.ce.vue` 这种以 `.ce.vue` 结尾的组件，会按 Custom Element 的方式处理。随后在 `src/lib/index.ts` 中通过 `defineCustomElement` 注册：

```ts
export const SMART_ASSISTANT_TAG = 'smart-assistant-widget';

export function registerSmartAssistant(tagName = SMART_ASSISTANT_TAG) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, defineCustomElement(SmartAssistantElement));
  }
}
```

这样外部页面可以直接写：

```html
<smart-assistant-widget
  title="站内智能助手"
  greeting="你好，我可以帮助你理解当前页面。"
  placeholder="请输入你的问题"
></smart-assistant-widget>
```

也可以通过 JS API 挂载：

```ts
mountSmartAssistant({
  container: '#widget-slot',
  title: '站内智能助手',
  greeting: '你好，我是嵌入当前页面的智能助手。',
  placeholder: '问点什么...',
});
```

`mountSmartAssistant` 内部会找到目标容器，创建 `<smart-assistant-widget>`，再把配置写成 attribute：

```ts
const element = document.createElement(SMART_ASSISTANT_TAG);

if (options.title) {
  element.setAttribute('title', options.title);
}
```

这使得组件具备两种接入方式：

1. **现代工程接入**：通过 npm 包或构建产物引入，调用挂载 API。
2. **普通网页接入**：通过 `<script>` 加载 IIFE 产物，再使用自定义标签。

Web Component 的另一个价值是 Shadow DOM。助手的 DOM 和 CSS 被封装起来，宿主页即使有全局按钮样式、全局字体、全局 reset，也不容易影响组件内部。这对于“嵌入任意页面”的组件非常重要。

## 四、三种交互形态：从低打扰到沉浸式

智能助手的交互设计，不能一上来就占据大量屏幕空间。用户可能只是偶尔需要它，也可能正在认真阅读页面内容。所以组件设计了三种模式：

```ts
type AssistantMode = 'dock' | 'collab' | 'immersive';
```

### 1. Dock：右下角悬浮入口

初始状态是一个右下角悬浮入口。它只占很小空间，作为“随时可用”的入口存在。

```vue
<button
  v-if="mode === 'dock'"
  class="dock-orb"
  type="button"
  @click="openCollabMode"
>
  ...
</button>
```

用户点击后进入协作模式：

```ts
function openCollabMode() {
  mode.value = 'collab';
  runtimeSandbox.requestAnimationFrame(() => {
    ensurePosition();
    scrollToBottom('smooth');
  });
}
```

这里除了切换模式，还会重新计算面板位置并滚动到底部，避免展开后出现位置错乱或消息不可见。

### 2. Collab：可拖拽协作浮层

协作模式是一个浮动面板，适合用户一边看页面一边提问。它的定位不是固定写死，而是通过 `position` 状态和 `transform` 控制：

```vue
:style="
  mode === 'collab'
    ? {
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }
    : undefined
"
```

拖拽逻辑绑定在 header 上：

```ts
function onHeaderPointerDown(event: PointerEvent) {
  if (mode.value !== 'collab') {
    return;
  }

  const target = event.target as HTMLElement | null;
  if (target?.closest('button, textarea')) {
    return;
  }

  dragState.active = true;
  dragState.pointerId = event.pointerId;
  dragState.offsetX = event.clientX - position.value.x;
  dragState.offsetY = event.clientY - position.value.y;
}
```

这里有两个细节：

1. 只有协作模式允许拖拽，沉浸模式不需要拖拽。
2. 如果点击的是按钮或输入框，不触发拖拽，避免误操作。

拖动过程中会限制面板不能被拖出窗口：

```ts
position.value = {
  x: Math.min(
    Math.max(margin, event.clientX - dragState.offsetX),
    Math.max(margin, window.innerWidth - panelWidth - margin),
  ),
  y: Math.min(
    Math.max(margin, event.clientY - dragState.offsetY),
    Math.max(margin, window.innerHeight - panelHeight - margin),
  ),
};
```

### 3. Immersive：沉浸式面板

如果用户需要阅读长回答，或者同时对比多个 Agent 的输出，协作浮层会显得不够宽。沉浸模式会把面板扩展成居中大面板，在桌面端使用两栏布局：

```css
.widget-shell.mode-immersive {
  inset: 24px;
  max-width: min(1120px, calc(100vw - 48px));
  height: calc(100dvh - 48px);
  margin: auto;
  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
}
```

在移动端则退回单栏全屏：

```css
@media (max-width: 640px) {
  .widget-shell,
  .widget-shell.mode-collab,
  .widget-shell.mode-immersive {
    inset: 0;
    width: 100vw;
    height: 100dvh;
    border-radius: 0;
    transform: none !important;
  }
}
```

这就是一个典型的产品化思路：不是只把功能做出来，还要考虑用户在不同场景下的使用节奏。

## 五、流式协议设计：为什么选择 NDJSON

AI 回答如果等完整结果返回再渲染，体验会比较差。用户会长时间面对 loading 状态，不知道系统是否还在工作。因此项目采用流式输出。

后端返回的不是一个完整 JSON，而是一行一条 JSON 事件，也就是 NDJSON：

```json
{"type":"chunk","agentId":"planner","agentName":"Agent 1","field":"content","content":"你"}
{"type":"chunk","agentId":"planner","agentName":"Agent 1","field":"content","content":"好"}
{"type":"done","agentId":"planner","agentName":"Agent 1"}
{"type":"done"}
```

对应的类型定义在 `types.ts`：

```ts
export interface StreamChunk {
  type: 'chunk' | 'done';
  content?: string;
  agentId?: string;
  agentName?: string;
  field?: 'think' | 'content';
  source?: string[];
}
```

这个协议刻意设计得比较薄：

| 字段 | 含义 |
| --- | --- |
| `type` | 当前事件类型，`chunk` 表示内容片段，`done` 表示完成 |
| `agentId` | 当前片段属于哪个 Agent |
| `agentName` | 用于 UI 展示的 Agent 名称 |
| `field` | 当前片段写入哪个字段，比如 `think` 或 `content` |
| `content` | 本次增量文本 |
| `source` | 可选来源信息，后续可用于引用展示 |

这种协议的好处是 UI 层不用知道后端到底接的是 mock、SSE、OpenAI 风格接口，还是内部 AI 网关。只要最终转成 `StreamChunk`，上层渲染逻辑就不用变。

## 六、前端如何解析 ReadableStream

核心解析逻辑在 `chatStream.ts`：

```ts
export async function* createChatStream(
  userInput: string,
  agentCount = 2,
  signal?: AbortSignal,
): AsyncGenerator<StreamChunk> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: userInput,
      agentCount,
    }),
    signal,
  });

  if (!response.ok || !response.body) {
    throw new Error(`Chat request failed: ${response.status}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }
      yield JSON.parse(trimmed) as StreamChunk;
    }
  }

  const tail = buffer.trim();
  if (tail) {
    yield JSON.parse(tail) as StreamChunk;
  }
}
```

这里最关键的是 `buffer`。

网络分片不保证一次 `reader.read()` 就刚好读到一整行 JSON。可能第一次只读到半个 JSON，下一次才读到剩下部分。如果每次拿到 `value` 就直接 `JSON.parse`，很容易报错。

所以正确做法是：

1. 用 `TextDecoder` 把二进制分片转成文本。
2. 追加到 `buffer`。
3. 按 `\n` 拆分。
4. 最后一段可能是不完整 JSON，继续留在 `buffer`。
5. 完整行才执行 `JSON.parse` 并 `yield` 给上层。

`createChatStream` 被写成 `async generator`，上层可以用非常自然的方式消费：

```ts
for await (const part of createChatStream(trimmed, 2, requestController.signal)) {
  // 增量处理每个 chunk
}
```

这比回调式写法更容易维护，也更符合“流式事件逐个到达”的心智模型。

## 七、多 Agent 如何避免内容串流

项目不只是单路回答，而是支持多个 Agent 并行输出。服务端会让不同 Agent 的 chunk 交错返回：

```txt
planner: 你
reviewer: 我
planner: 好
reviewer: 先
...
```

如果前端只维护一个字符串，就会把不同 Agent 的内容混在一起。所以 `useChat.ts` 里把一个 assistant 消息拆成多个 `answers`：

```ts
export interface AssistantAnswer {
  id: string;
  agentId: string;
  agentName: string;
  think: string;
  content: string;
  source: string[];
  streaming?: boolean;
}
```

发送消息时，先压入用户消息，再创建一条 assistant 消息：

```ts
messages.value.push({
  id: createId(),
  role: 'user',
  content: trimmed,
  createdAt: Date.now(),
});

const assistantMessage = reactive<ChatMessage>({
  id: createId(),
  role: 'assistant',
  content: '',
  createdAt: Date.now(),
  streaming: true,
  answers: [],
});

messages.value.push(assistantMessage);
```

每次收到 chunk，根据 `agentId` 找到对应 answer。如果不存在，就创建：

```ts
function ensureAnswer(agentId: string, agentName: string): AssistantAnswer {
  let answer = assistantMessage.answers!.find((a) => a.agentId === agentId);
  if (!answer) {
    answer = reactive<AssistantAnswer>({
      id: createId(),
      agentId,
      agentName,
      think: '',
      content: '',
      source: [],
      streaming: true,
    });
    assistantMessage.answers!.push(answer);
  }
  return answer;
}
```

然后把内容追加到对应字段：

```ts
if (part.field === 'think' && part.content) {
  answer.think += part.content;
} else if (part.content) {
  answer.content += part.content;
}
```

当收到某个 Agent 的完成事件，只关闭该 Agent 的 streaming 状态：

```ts
if (part.type === 'done' && part.agentId) {
  const answer = assistantMessage.answers!.find((a) => a.agentId === part.agentId);
  if (answer) {
    answer.streaming = false;
  }
}
```

当收到不带 `agentId` 的 `done`，表示整个回答完成：

```ts
if (part.type === 'done' && !part.agentId) {
  assistantMessage.streaming = false;
}
```

这样就形成了两个层级的完成状态：

1. 单个 Agent 完成。
2. 整条 assistant 消息完成。

UI 上则根据 `message.answers` 渲染多张 Agent 卡片：

```vue
<div
  v-for="answer in message.answers"
  :key="answer.id"
  class="agent-card"
  :data-agent-id="answer.agentId"
>
  <div class="agent-card-header">
    <span class="agent-tag">{{ answer.agentName }}</span>
    <span v-if="answer.streaming" class="agent-streaming-badge">生成中</span>
  </div>
  <div class="agent-card-body">
    <p>{{ answer.content }}</p>
    <span v-if="answer.streaming" class="cursor" aria-hidden="true"></span>
  </div>
</div>
```

这个设计很适合扩展到“规划 Agent + 审查 Agent”“检索 Agent + 总结 Agent”“快答 Agent + 深答 Agent”等场景。

## 八、服务端如何模拟流式多 Agent

本地服务用 Express 实现，入口是 `/api/chat`。

服务端设置响应头：

```js
res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
res.setHeader('Cache-Control', 'no-cache, no-transform');
res.setHeader('Connection', 'keep-alive');
res.flushHeaders?.();
```

然后把每个 Agent 的段落拆成字符队列：

```js
const streams = selectedAgents.map((agent) => ({
  ...agent,
  queue: agent.paragraphs.flatMap((paragraph, paragraphIndex) => {
    const units = splitIntoStreamUnits(paragraph).map((unit) => ({
      type: 'chunk',
      agentId: agent.agentId,
      agentName: agent.agentName,
      field: 'content',
      content: unit,
    }));

    if (paragraphIndex < agent.paragraphs.length - 1) {
      units.push({
        type: 'chunk',
        agentId: agent.agentId,
        agentName: agent.agentName,
        field: 'content',
        content: '\n',
      });
    }

    return units;
  }),
}));
```

接着用循环交错写入：

```js
while (streams.some((stream) => stream.queue.length > 0)) {
  for (const stream of streams) {
    const nextChunk = stream.queue.shift();
    if (!nextChunk) {
      continue;
    }

    await sleep(resolveChunkDelay(nextChunk.content));
    res.write(`${JSON.stringify(nextChunk)}\n`);
  }
}
```

这个 mock 服务虽然简单，但很好地模拟了真实大模型流式输出里的几个特征：

1. 内容不是一次返回。
2. 每个 chunk 到达时间不完全一致。
3. 多路 Agent 可能交错返回。
4. 每个 Agent 有自己的完成事件。
5. 最后还有全局完成事件。

后续接真实模型时，可以保留前端协议不变，只在服务端把真实模型的 token stream 转换成 NDJSON 事件即可。

## 九、会话历史：localStorage 也要做数据兜底

项目实现了本地会话历史，主要包括：

1. 当前会话 ID 保存。
2. 最近会话列表保存。
3. 历史会话切换。
4. 新建会话。
5. 最多保留 30 条。
6. 读取历史时做 normalize，避免脏数据导致组件崩溃。

相关 key：

```ts
const CURRENT_SESSION_STORAGE_KEY = 'smart-assistant-current-session-id';
const SESSION_STORAGE_KEY = 'smart-assistant-history-sessions';
const SESSION_LIMIT = 30;
```

每当 `messages` 变化，就持久化当前会话：

```ts
watch(
  messages,
  (value) => {
    persistSession(currentSessionId.value, value, initialGreeting);
  },
  { deep: true },
);
```

历史列表是一个 computed：

```ts
const sessionHistory = computed<ChatSessionHistoryItem[]>(() =>
  loadStoredSessions()
    .filter((session) => session.messages.some((message) => message.role === 'user'))
    .sort((left, right) => right.updatedAt - left.updatedAt)
    .map((session) => {
      const previewMessage = [...session.messages]
        .reverse()
        .find((message) => message.content.trim().length > 0);

      return {
        id: session.id,
        title: getSessionTitle(session.messages),
        preview: previewMessage?.content.trim() || '暂无内容',
        createdAt: session.createdAt,
        updatedAt: session.updatedAt,
        messageCount: session.messages.length,
      };
    }),
);
```

这里有个小设计：只有包含用户消息的会话才展示到历史列表里。这样单纯初始化出来的空会话不会污染历史记录。

更重要的是读取 localStorage 时做了 normalize：

```ts
function normalizeSession(value: unknown): StoredChatSession | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const candidate = value as Partial<StoredChatSession>;
  if (
    typeof candidate.id !== 'string' ||
    typeof candidate.createdAt !== 'number' ||
    typeof candidate.updatedAt !== 'number' ||
    !Array.isArray(candidate.messages)
  ) {
    return null;
  }

  const messages = candidate.messages
    .map(normalizeMessage)
    .filter((message): message is ChatMessage => message !== null);

  if (messages.length === 0) {
    return null;
  }

  return {
    id: candidate.id,
    createdAt: candidate.createdAt,
    updatedAt: candidate.updatedAt,
    messages,
  };
}
```

这是做组件库时很容易被忽略的一点：浏览器本地存储是不可信的。用户可能手动改，旧版本也可能留下不兼容数据。组件不能因为 localStorage 里有一段坏 JSON 就直接挂掉。

## 十、样式设计：组件既要独立，也要像产品

这个助手不是一个裸功能 demo，而是做了比较完整的产品化视觉：

1. 右下角入口使用轻量胶囊式按钮，减少打扰。
2. 面板使用浅色玻璃质感，避免原本深色 UI 对宿主页造成过强压迫。
3. 用户消息和助手消息通过颜色、头像、对齐方式区分。
4. 多 Agent 使用卡片分组展示，避免内容串在一起。
5. 输入框有明显 focus 状态。
6. 生成中状态使用 badge 和光标动画表达。
7. 历史面板浮在当前面板之上，但尺寸受控。
8. 移动端自动全屏，避免小屏拖拽体验变差。

样式变量集中在 `:host` 上：

```css
:host {
  --sa-font-family:
    'PingFang SC', 'Microsoft YaHei', 'Segoe UI', 'Helvetica Neue', sans-serif;
  --sa-ink: #172033;
  --sa-ink-strong: #0f172a;
  --sa-muted: #64748b;
  --sa-brand: #1fb6a6;
  --sa-brand-strong: #0f766e;
  --sa-accent: #f59e0b;
  --sa-shadow: 0 24px 80px rgba(15, 23, 42, 0.2);
}
```

把颜色、阴影、字体做成变量，有利于后续开放主题能力。比如未来可以支持：

```html
<smart-assistant-widget theme="dark"></smart-assistant-widget>
```

或者通过 CSS custom properties 给宿主页面有限度地定制品牌色。

## 十一、构建方式：输出 ES Module 和 IIFE

项目使用 Vite Library Mode 打包：

```ts
build: {
  lib: {
    entry: fileURLToPath(new URL('./src/lib/index.ts', import.meta.url)),
    name: 'SmartAssistantWidget',
    fileName: (format) => `smart-assistant-widget.${format}.js`,
    formats: ['es', 'iife'],
  },
  cssCodeSplit: false,
  rollupOptions: {
    output: {
      exports: 'named',
    },
  },
}
```

产物有两类：

```txt
dist/smart-assistant-widget.es.js
dist/smart-assistant-widget.iife.js
```

ES Module 适合现代前端工程：

```ts
import { mountSmartAssistant } from 'smart-assistant-widget';

mountSmartAssistant({
  container: '#assistant-root',
});
```

IIFE 适合普通 HTML 页面：

```html
<script src="./dist/smart-assistant-widget.iife.js"></script>
<script>
  SmartAssistantWidget.mountSmartAssistant({
    container: '#assistant-root',
    title: '站内智能助手',
  });
</script>
```

这种双格式输出对于“可嵌入组件”很实用。因为你无法假设所有接入方都有现代工程化环境。

## 十二、这个项目的亮点

从工程角度看，这个项目的亮点不在于“做了一个聊天框”，而在于它把 AI 助手当成一个可交付、可嵌入、可扩展的组件产品来设计。

### 1. 接入边界清晰

外部只需要知道：

```ts
registerSmartAssistant()
mountSmartAssistant(options)
```

或者直接使用：

```html
<smart-assistant-widget></smart-assistant-widget>
```

至于内部使用 Vue、如何维护状态、如何渲染多 Agent、如何解析流式数据，宿主页面都不需要关心。

### 2. 协议驱动 UI

前端不绑定具体模型接口，而是绑定 `StreamChunk`。这让后续替换后端实现时成本很低。

比如后续接入真实大模型，可以在服务端做转换：

```txt
OpenAI stream / SSE / 内部网关
            ↓
统一 StreamChunk
            ↓
前端现有 useChat 和 UI
```

### 3. 多 Agent 状态模型可扩展

`answers` 数组让同一条 assistant 消息天然支持多路输出。后续可以继续扩展：

1. `think` 字段展示思考过程。
2. `source` 字段展示引用来源。
3. `agentName` 区分不同角色。
4. `streaming` 控制单卡片生成状态。
5. `agentId` 支持稳定聚合。

### 4. 产品体验完整

组件有悬浮入口、拖拽、沉浸模式、快捷问题、生成中状态、历史会话、移动端适配。这些细节让它更接近真实产品，而不是一个只展示核心技术的 demo。

## 十三、可以继续优化的方向

这个项目已经形成了一个完整闭环，但如果要继续往真实业务推进，还可以补几类能力。

### 1. 取消生成和重试

当前 `useChat` 已经引入了 `AbortController`，后续可以在 UI 上增加“停止生成”按钮。用户停止后，调用 controller abort，并把当前 Agent 状态置为完成或中断。

### 2. 错误事件细分

目前错误兜底比较基础。真实项目中可以扩展协议：

```ts
type StreamChunk =
  | { type: 'chunk'; ... }
  | { type: 'done'; ... }
  | { type: 'error'; agentId?: string; message: string; code?: string };
```

这样可以区分网络失败、模型超时、鉴权失败、某个 Agent 失败等情况。

### 3. 长会话性能优化

如果消息非常多，DOM 会持续增长。后续可以考虑：

1. 消息虚拟列表。
2. 历史分页。
3. 长回答折叠。
4. 只保存摘要到 localStorage，完整历史放后端。

### 4. 接入真实鉴权和业务上下文

嵌入业务页面时，助手往往需要知道：

1. 当前用户是谁。
2. 当前页面是什么业务对象。
3. 当前租户或权限范围。
4. 当前页面可用的工具调用有哪些。

可以在 `WidgetMountOptions` 中增加：

```ts
interface WidgetMountOptions {
  container?: Element | string;
  title?: string;
  greeting?: string;
  placeholder?: string;
  userId?: string;
  tenantId?: string;
  context?: Record<string, unknown>;
}
```

然后请求 `/api/chat` 时一并传给后端。

### 5. 主题定制

作为组件库，后续可以开放主题 token，让宿主系统传入品牌色、圆角、字体尺寸等配置。需要注意的是，主题能力要克制，不要把内部样式完全暴露出去，否则组件稳定性会变差。

## 十四、总结

这个项目从一个看似简单的“智能助手”出发，实际覆盖了很多前端工程中的关键问题：

1. 如何把 Vue 组件封装成可跨技术栈使用的 Web Component。
2. 如何用 Shadow DOM 解决第三方页面嵌入时的样式隔离。
3. 如何设计轻量的流式协议，让 UI 与后端模型实现解耦。
4. 如何用 `ReadableStream` 和 `TextDecoder` 稳定解析 NDJSON。
5. 如何在同一条回答里聚合多个 Agent 的并行输出。
6. 如何处理本地会话历史和脏数据兜底。
7. 如何设计从悬浮入口到沉浸模式的完整交互体验。
8. 如何通过 Vite Library Mode 输出适配不同接入方式的产物。

如果只看表层，它是一个聊天组件；但从工程实现看，它更像是一个“可嵌入 AI 能力容器”。它把接入方式、运行隔离、流式协议、状态聚合和产品交互都提前设计好了。后续无论是接真实大模型、接企业内部知识库，还是接多 Agent 编排服务，都可以在现有骨架上继续演进。

这也是做 AI 应用前端时很值得坚持的一点：不要只把模型返回内容显示出来，而要先设计好 AI 能力进入业务系统的边界。边界清楚了，后面的能力扩展才会轻。
