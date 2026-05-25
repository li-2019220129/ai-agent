import type { StreamChunk } from '../types';

const MOCK_RESPONSES = [
  [
    '你好，我已经收到你的问题。',
    '当前是 mock 流式输出模式，后续你只需要把这里替换成真实 SSE、Fetch Stream 或 WebSocket 数据源。',
    '我现在会按分片逐步返回内容，来模拟智能助手边生成边输出的效果。',
  ],
  [
    '如果你计划把它嵌入任意网页，',
    '推荐优先使用 Web Component + Shadow DOM，',
    '这样可以天然隔离宿主页面的 DOM 结构和大部分 CSS 污染。',
  ],
  [
    '当前这套代码已经把展示层、聊天状态层、流式服务层拆开了。',
    '后面接入真实模型接口时，只需要替换 mockStream 服务，不需要大改 UI。',
  ],
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function* createMockStream(
  userInput: string,
): AsyncGenerator<StreamChunk> {
  const base = MOCK_RESPONSES[userInput.length % MOCK_RESPONSES.length];
  const chunks = [...base];

  if (userInput.trim()) {
    chunks.unshift(`你刚才输入的是：“${userInput.trim()}”。`);
  }

  for (const chunk of chunks) {
    await sleep(350 + Math.random() * 500);
    yield {
      type: 'chunk',
      content: `${chunk}${chunk.endsWith('。') ? '' : ' '}`,
    };
  }

  await sleep(180);
  yield { type: 'done' };
}
