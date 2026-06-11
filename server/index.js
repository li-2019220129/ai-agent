import cors from 'cors';
import express from 'express';

const app = express();
const port = Number(process.env.PORT || 3001);
const MAX_AGENT_COUNT = 2;

const AGENT_PROFILES = [
  {
    agentId: 'planner',
    agentName: 'Agent 1',
    voice: '结构化分析',
    responses: [
      [
        '我先按问题拆解目标，再给出清晰的改造路径。',
        '当前服务端已经适合做流式输出，我们只需要把单路文本改成按 agent 维度分发的流事件。',
        '这样前端就能把两路回答同时渲染出来，而不是等一整段文本结束后再统一展示。',
      ],
      [
        '如果你准备把它接进真实多模型场景，建议保留统一的流式协议层。',
        '前端只认 agentId、agentName、field 和 content，后端就可以自由切换成真实模型、SSE 或网关聚合。',
      ],
      [
        '这个版本里我会优先保证体验可见：两位 agent 同步输出、互不覆盖、收尾状态正确。',
        '后面再继续扩展更多字段，比如思考过程、引用来源或者模型耗时，也会比较顺手。',
      ],
    ],
  },
  {
    agentId: 'reviewer',
    agentName: 'Agent 2',
    voice: '实现建议',
    responses: [
      [
        '我会重点关注最终页面效果，让多 agent 的输出一眼就能区分开。',
        '最直接的方式是把一条 assistant 消息拆成两张答案卡，每张卡单独流式刷新。',
        '这样既保留同一次问答的上下文，又不会把不同 agent 的内容混在一起。',
      ],
      [
        '从接口设计上看，后端最好逐条返回带 agent 标识的 chunk。',
        '前端收到后只更新对应卡片内容，天然就支持同步显示，也方便以后接入真实并发请求。',
      ],
      [
        '如果你之后还想做对比阅读，可以继续在卡片上补充来源、标签和完成状态。',
        '这次我先把协议和界面骨架搭好，后续增强会比较轻量。',
      ],
    ],
  },
];

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'smart-assistant-server',
    timestamp: Date.now(),
  });
});

app.post('/api/chat', async (req, res) => {
  const userInput =
    typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const agentCount = clampAgentCount(req.body?.agentCount);
  const selectedAgents = AGENT_PROFILES.slice(0, agentCount).map((agent, index) =>
    buildAgentResponse(agent, userInput, index),
  );

  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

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

  for (const stream of streams) {
    await sleep(60);
    res.write(
      `${JSON.stringify({
        type: 'done',
        agentId: stream.agentId,
        agentName: stream.agentName,
      })}\n`,
    );
  }

  await sleep(40);
  res.write(`${JSON.stringify({ type: 'done' })}\n`);
  res.end();
});

app.listen(port, () => {
  process.stdout.write(`Smart assistant server running at http://localhost:${port}\n`);
});

function clampAgentCount(value) {
  const count = Number(value);
  if (!Number.isFinite(count)) {
    return MAX_AGENT_COUNT;
  }

  return Math.min(MAX_AGENT_COUNT, Math.max(1, Math.floor(count)));
}

function buildAgentResponse(agent, userInput, index) {
  const base =
    agent.responses[(userInput.length + index) % agent.responses.length] ||
    agent.responses[0];
  const paragraphs = [...base];

  if (userInput) {
    paragraphs.unshift(`收到你的问题：“${userInput}”。我从${agent.voice}这个角度来回答。`);
  }

  return {
    agentId: agent.agentId,
    agentName: agent.agentName,
    paragraphs,
  };
}

function splitIntoStreamUnits(text) {
  return Array.from(text);
}

function resolveChunkDelay(unit) {
  if ('，。；：！？'.includes(unit)) {
    return 80;
  }

  if (unit === '\n') {
    return 100;
  }

  return 18 + Math.floor(Math.random() * 20);
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
