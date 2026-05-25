import type { StreamChunk } from '../types';

export async function* createChatStream(
  userInput: string,
  agentCount = 2,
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
      console.log('Processing line:', trimmed);
      yield JSON.parse(trimmed) as StreamChunk;
    }
  }

  const tail = buffer.trim();
  if (tail) {
    yield JSON.parse(tail) as StreamChunk;
  }
}
