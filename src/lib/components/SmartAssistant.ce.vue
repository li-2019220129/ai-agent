<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { useChat } from '../composables/useChat';
import type { ChatSessionHistoryItem } from '../types';

type AssistantMode = 'dock' | 'collab' | 'immersive';

const props = withDefaults(
  defineProps<{
    title?: string;
    greeting?: string;
    placeholder?: string;
  }>(),
  {
    title: '智能助手',
    greeting:
      '你好，我是你的页面智能助手。你可以直接输入问题，我会用流式输出的方式一边生成一边回复。',
    placeholder: '请输入你的问题...',
  },
);

const QUICK_ACTIONS = [
  '帮我总结这个页面的核心能力',
  '把它切换成更沉浸的讲解方式',
  '给我一个落地的接入方案',
];

const draft = ref('');
const mode = ref<AssistantMode>('dock');
const showHistoryPanel = ref(false);
const panelRef = ref<HTMLElement | null>(null);
const messagesRef = ref<HTMLElement | null>(null);
const position = ref({ x: 0, y: 0 });
const dragState = {
  active: false,
  pointerId: -1,
  offsetX: 0,
  offsetY: 0,
};

const {
  currentSessionId,
  messages,
  pending,
  sendMessage,
  sessionHistory,
  openSession,
  startNewSession,
} = useChat(props.greeting);

const canSend = computed(() => draft.value.trim().length > 0 && !pending.value);
const showHeroPanel = computed(
  () => messages.value.length <= 1 && draft.value.trim().length === 0 && !pending.value,
);
const historyItems = computed(() =>
  sessionHistory.value.map((item) => ({
    ...item,
    active: item.id === currentSessionId.value,
  })),
);

const modeLabel = computed(() => {
  if (mode.value === 'immersive') {
    return '沉浸式';
  }

  if (mode.value === 'collab') {
    return '协作式';
  }

  return '待命中';
});

function openCollabMode() {
  mode.value = 'collab';
  requestAnimationFrame(() => {
    ensurePosition();
    scrollToBottom('smooth');
  });
}

function toggleImmersiveMode() {
  mode.value = mode.value === 'immersive' ? 'collab' : 'immersive';
  requestAnimationFrame(() => {
    ensurePosition();
    scrollToBottom('auto');
  });
}

function minimizeToDock() {
  showHistoryPanel.value = false;
  mode.value = 'dock';
}

function toggleHistoryPanel() {
  showHistoryPanel.value = !showHistoryPanel.value;
}

async function handleSend() {
  const content = draft.value.trim();
  if (!content) {
    return;
  }

  draft.value = '';
  if (mode.value === 'dock') {
    mode.value = 'collab';
  }

  await sendMessage(content);
}

function applyQuickAction(content: string) {
  draft.value = content;
  void handleSend();
}

function openHistoryItem(item: ChatSessionHistoryItem) {
  showHistoryPanel.value = false;
  openSession(item.id);
  void nextTick(() => scrollToBottom('auto'));
}

function createNewConversation() {
  showHistoryPanel.value = false;
  startNewSession();
  void nextTick(() => scrollToBottom('auto'));
}

function formatHistoryTime(value: number) {
  return new Date(value).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    void handleSend();
  }
}

function ensurePosition() {
  if (mode.value !== 'collab') {
    return;
  }

  const panel = panelRef.value;
  const panelWidth = panel?.offsetWidth ?? 460;
  const panelHeight = panel?.offsetHeight ?? 720;
  const margin = 24;
  const maxX = Math.max(margin, window.innerWidth - panelWidth - margin);
  const maxY = Math.max(margin, window.innerHeight - panelHeight - margin);

  if (position.value.x === 0 && position.value.y === 0) {
    position.value = {
      x: maxX,
      y: maxY,
    };
    return;
  }

  position.value = {
    x: Math.min(Math.max(margin, position.value.x), maxX),
    y: Math.min(Math.max(margin, position.value.y), maxY),
  };
}

function onHeaderPointerDown(event: PointerEvent) {
  if (mode.value !== 'collab') {
    return;
  }

  const panel = panelRef.value;
  if (!panel) {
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
  panel.setPointerCapture?.(event.pointerId);
}

function onGlobalPointerMove(event: PointerEvent) {
  if (!dragState.active || dragState.pointerId !== event.pointerId) {
    return;
  }

  const panel = panelRef.value;
  const panelWidth = panel?.offsetWidth ?? 460;
  const panelHeight = panel?.offsetHeight ?? 720;
  const margin = 16;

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
}

function stopDragging(event?: PointerEvent) {
  if (event && dragState.pointerId !== event.pointerId) {
    return;
  }

  dragState.active = false;
  dragState.pointerId = -1;
}

function scrollToBottom(behavior: ScrollBehavior) {
  const container = messagesRef.value;
  if (!container) {
    return;
  }

  container.scrollTo({
    top: container.scrollHeight,
    behavior,
  });
}

watch(
  () =>
    messages.value
      .map((message) => {
        const answersKey = (message.answers ?? [])
          .map((a) => `${a.agentId}:${a.content}:${a.streaming}`)
          .join(';');
        return `${message.id}:${message.content}|${answersKey}`;
      })
      .join('||'),
  () => {
    void nextTick(() => scrollToBottom('smooth'));
  },
);

watch(
  () => mode.value,
  (value) => {
    if (value !== 'dock') {
      requestAnimationFrame(() => {
        ensurePosition();
        scrollToBottom('auto');
      });
    }
  },
);

onMounted(() => {
  ensurePosition();
  window.addEventListener('resize', ensurePosition);
  window.addEventListener('pointermove', onGlobalPointerMove);
  window.addEventListener('pointerup', stopDragging);
  window.addEventListener('pointercancel', stopDragging);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', ensurePosition);
  window.removeEventListener('pointermove', onGlobalPointerMove);
  window.removeEventListener('pointerup', stopDragging);
  window.removeEventListener('pointercancel', stopDragging);
});
</script>

<template>
  <div class="assistant-root">
    <Transition name="assistant-shell" mode="out-in" appear>
      <button v-if="mode === 'dock'" key="dock" class="dock-orb" type="button" @click="openCollabMode">
        <span class="dock-orb-core"></span>
        <span class="dock-orb-ring"></span>
        <span class="dock-copy">
          <strong>AI</strong>
          <small>点击进入协作模式</small>
        </span>
      </button>

      <section v-else key="panel" ref="panelRef" class="widget-shell"
        :class="[`mode-${mode}`, { 'has-hero': showHeroPanel }]" :style="mode === 'collab'
          ? {
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          }
          : undefined
          ">
        <header class="widget-header" @pointerdown="onHeaderPointerDown">
          <div class="header-copy">
            <span class="eyebrow">{{ modeLabel }}</span>
            <h1>{{ title }}</h1>
            <p>可拖动、可切换模式、流式输出实时生成</p>
          </div>

          <div class="header-actions">
            <span class="status" :data-pending="pending">
              {{ pending ? '正在生成' : '在线' }}
            </span>
            <button class="icon-button" type="button" title="历史记录" @click="toggleHistoryPanel">
              历史
            </button>
            <button class="icon-button" type="button" :title="mode === 'immersive' ? '切回协作模式' : '切换沉浸模式'"
              @click="toggleImmersiveMode">
              {{ mode === 'immersive' ? '协作' : '沉浸' }}
            </button>
            <button class="icon-button ghost" type="button" title="收起" @click="minimizeToDock">
              收起
            </button>
          </div>
        </header>

        <aside v-if="showHistoryPanel" class="history-panel">
          <div class="history-header">
            <div>
              <p class="history-kicker">History</p>
              <h2>历史会话</h2>
            </div>
            <div class="history-actions">
              <button class="icon-button" type="button" title="新建对话" @click="createNewConversation">
                新对话
              </button>
              <button class="icon-button ghost" type="button" title="关闭历史记录" @click="toggleHistoryPanel">
                关闭
              </button>
            </div>
          </div>

          <div v-if="historyItems.length > 0" class="history-list">
            <button v-for="item in historyItems" :key="item.id" class="history-item" :class="{ active: item.active }"
              type="button" @click="openHistoryItem(item)">
              <div class="history-item-top">
                <span class="history-time">{{ formatHistoryTime(item.updatedAt) }}</span>
                <span v-if="item.active" class="history-badge">当前</span>
              </div>
              <strong>{{ item.title }}</strong>
              <small>{{ item.preview }}</small>
              <span class="history-meta">{{ item.messageCount }} 条消息</span>
            </button>
          </div>

          <div v-else class="history-empty">
            还没有可查看的历史会话，先问我一个问题试试。
          </div>
        </aside>

        <section v-if="showHeroPanel" class="hero-panel">
          <div class="hero-copy">
            <p class="hero-kicker">Smart Copilot</p>
            <h2>从悬浮助手切到沉浸对话，让整个体验连成一体。</h2>
            <p class="hero-text">
              协作模式适合边看页面边提问，沉浸模式适合长回答和深度讲解。
            </p>
          </div>
          <div class="quick-actions">
            <button v-for="item in QUICK_ACTIONS" :key="item" class="quick-action" type="button"
              @click="applyQuickAction(item)">
              {{ item }}
            </button>
          </div>
        </section>

        <main ref="messagesRef" class="messages">
          <article v-for="message in messages" :key="message.id" class="message" :class="`role-${message.role}`"
            :data-message-id="message.id">
            <div class="avatar">
              {{ message.role === 'assistant' ? 'AI' : '你' }}
            </div>
            <div class="bubble-area">
              <template v-if="message.answers && message.answers.length > 0">
                <div class="agent-cards" :class="`agent-count-${message.answers.length}`">
                  <div v-for="answer in message.answers" :key="answer.id" class="agent-card"
                    :data-agent-id="answer.agentId">
                    <div class="agent-card-header">
                      <span class="agent-tag">{{ answer.agentName }}</span>
                      <span v-if="answer.streaming" class="agent-streaming-badge">生成中</span>
                    </div>
                    <div class="agent-card-body">
                      <p>{{ answer.content }}</p>
                      <span v-if="answer.streaming" class="cursor" aria-hidden="true"></span>
                    </div>
                  </div>
                </div>
              </template>
              <template v-else>
                <div class="bubble">
                  <p>{{ message.content }}</p>
                  <span v-if="message.streaming" class="cursor" aria-hidden="true"></span>
                </div>
              </template>
            </div>
          </article>
        </main>

        <footer class="composer">
          <textarea v-model="draft" class="composer-input" :placeholder="placeholder" rows="5" @keydown="onKeydown" />
          <div class="composer-actions">
            <p class="composer-tip">
              {{ pending ? '内容正在逐字流入中...' : 'Enter 发送，Shift + Enter 换行' }}
            </p>
            <button class="send-button" :disabled="!canSend" @click="handleSend">
              {{ pending ? '生成中...' : '发送' }}
            </button>
          </div>
        </footer>
      </section>
    </Transition>
  </div>
</template>

<style>
:host {
  --sa-font-family:
    'PingFang SC', 'Microsoft YaHei', 'Segoe UI', 'Helvetica Neue', sans-serif;
  --sa-bg-1: #09111f;
  --sa-bg-2: #132238;
  --sa-panel-border: rgba(148, 163, 184, 0.18);
  --sa-text: #ecf7ff;
  --sa-text-soft: #9ab0c9;
  --sa-brand: #6ee7f9;
  --sa-brand-warm: #f9c66e;
  --sa-assistant-bubble: rgba(10, 18, 32, 0.88);
  --sa-user-bubble: linear-gradient(135deg, #fff6d8, #ffe8a3);
  --sa-shadow: 0 28px 120px rgba(1, 8, 20, 0.34);
  display: block;
  font-family: var(--sa-font-family);
  color: var(--sa-text);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

.assistant-root {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
}

.dock-orb,
.widget-shell {
  pointer-events: auto;
}

.dock-orb {
  position: absolute;
  right: 24px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 92px;
  padding: 12px 16px 12px 12px;
  border: 0;
  border-radius: 999px;
  color: var(--sa-text);
  cursor: pointer;
  background:
    radial-gradient(circle at 25% 25%, rgba(249, 198, 110, 0.42), transparent 34%),
    linear-gradient(135deg, rgba(17, 34, 56, 0.96), rgba(8, 17, 31, 0.96));
  box-shadow: var(--sa-shadow);
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease;
}

.dock-orb:hover {
  transform: translateY(-2px) scale(1.01);
  box-shadow: 0 30px 90px rgba(4, 12, 28, 0.42);
}

.dock-orb-core,
.dock-orb-ring {
  position: absolute;
  inset: 10px auto 10px 10px;
  width: 48px;
  border-radius: 999px;
}

.dock-orb-core {
  background:
    radial-gradient(circle at 30% 30%, #fef3c7, #6ee7f9 48%, #2563eb 100%);
  box-shadow:
    inset 0 0 18px rgba(255, 255, 255, 0.36),
    0 0 30px rgba(34, 195, 238, 0.42);
}

.dock-orb-ring {
  border: 1px solid rgba(255, 255, 255, 0.28);
  animation: pulse 2.6s ease-out infinite;
}

.dock-copy {
  display: grid;
  margin-left: 50px;
  text-align: left;
}

.dock-copy strong {
  font-size: 15px;
}

.dock-copy small {
  color: var(--sa-text-soft);
}

.assistant-shell-enter-active,
.assistant-shell-leave-active {
  will-change: opacity, transform, filter;
}

.assistant-shell-enter-active.dock-orb {
  animation: dock-orb-enter 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.assistant-shell-leave-active.dock-orb {
  animation: dock-orb-leave 0.26s cubic-bezier(0.4, 0, 1, 1);
}

.assistant-shell-enter-active.widget-shell {
  overflow: hidden;
  animation: assistant-panel-enter 0.42s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.assistant-shell-leave-active.widget-shell {
  overflow: hidden;
  animation: assistant-panel-leave 0.24s cubic-bezier(0.4, 0, 1, 1);
}

.widget-shell {
  position: absolute;
  display: grid;
  align-items: stretch;
  width: min(460px, calc(100vw - 24px));
  height: min(720px, calc(100dvh - 24px));
  min-height: 0;
  max-height: calc(100dvh - 24px);
  border: 1px solid var(--sa-panel-border);
  border-radius: 30px;
  overflow: hidden;
  background:
    radial-gradient(circle at top right, rgba(110, 231, 249, 0.18), transparent 26%),
    radial-gradient(circle at bottom left, rgba(249, 198, 110, 0.12), transparent 28%),
    linear-gradient(180deg, rgba(19, 34, 56, 0.98), rgba(9, 17, 31, 0.98));
  box-shadow: var(--sa-shadow);
  backdrop-filter: blur(20px);
}

.widget-shell>* {
  min-width: 0;
}

.widget-shell.mode-collab {
  grid-template-rows: auto minmax(0, 1fr) auto;
}

.widget-shell.mode-collab.has-hero {
  grid-template-rows: auto auto minmax(0, 1fr) auto;
}

.widget-shell.mode-immersive {
  inset: 24px;
  width: auto;
  max-width: min(1120px, calc(100vw - 48px));
  height: calc(100dvh - 48px);
  min-height: 0;
  max-height: calc(100dvh - 48px);
  margin: auto;
  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto;
}

.widget-shell.mode-immersive .widget-header,
.widget-shell.mode-immersive .composer {
  grid-column: 1 / -1;
}

.widget-shell.mode-immersive .hero-panel {
  border-right: 1px solid rgba(148, 163, 184, 0.14);
  border-bottom: none;
}

.widget-shell.mode-collab .widget-header {
  grid-row: 1;
}

.widget-shell.mode-collab .hero-panel,
.widget-shell.mode-collab .messages {
  grid-row: 2;
}

.widget-shell.mode-collab.has-hero .messages {
  grid-row: 3;
}

.widget-shell.mode-collab .composer {
  grid-row: 3;
}

.widget-shell.mode-collab.has-hero .composer {
  grid-row: 4;
}

.widget-shell.mode-immersive .messages {
  padding-top: 24px;
}

.widget-shell.mode-immersive:not(.has-hero) .messages {
  grid-column: 1 / -1;
}

.widget-shell.mode-immersive .message.role-assistant .bubble-area {
  max-width: 100%;
}

.widget-shell.mode-immersive .message.role-assistant {
  justify-items: stretch;
}

.widget-shell.mode-immersive .message.role-assistant .bubble {
  max-width: 100%;
}

.widget-shell.mode-immersive .agent-cards.agent-count-2 {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.widget-shell.mode-collab .agent-cards.agent-count-2 {
  grid-template-columns: 1fr;
}

.widget-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 22px 18px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), transparent);
  cursor: grab;
}

.widget-header:active {
  cursor: grabbing;
}

.header-copy,
.header-actions,
.history-actions {
  display: flex;
  gap: 12px;
}

.header-copy {
  flex-direction: column;
}

.header-copy h1,
.header-copy p {
  margin: 0;
}

.header-copy h1 {
  font-size: 24px;
  line-height: 1.15;
}

.header-copy p {
  color: var(--sa-text-soft);
  font-size: 13px;
}

.header-actions {
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.history-actions {
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.eyebrow,
.hero-kicker,
.history-kicker {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--sa-brand);
}

.status,
.icon-button,
.quick-action,
.send-button,
.history-item,
.history-badge {
  border-radius: 999px;
}

.status {
  padding: 7px 12px;
  font-size: 12px;
  color: #dbeafe;
  background: rgba(7, 14, 26, 0.74);
  border: 1px solid rgba(110, 231, 249, 0.16);
}

.status[data-pending='true'] {
  color: #082f49;
  background: linear-gradient(135deg, #fce7a5, #6ee7f9);
}

.icon-button {
  border: 1px solid rgba(148, 163, 184, 0.16);
  padding: 9px 12px;
  font: inherit;
  color: var(--sa-text);
  background: rgba(255, 255, 255, 0.06);
  cursor: pointer;
}

.icon-button.ghost {
  color: var(--sa-text-soft);
}

.history-panel {
  position: absolute;
  top: 86px;
  right: 18px;
  z-index: 8;
  display: grid;
  gap: 14px;
  width: min(320px, calc(100% - 36px));
  max-height: min(520px, calc(100% - 120px));
  padding: 18px;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 24px;
  background: rgba(7, 14, 26, 0.96);
  box-shadow: 0 28px 80px rgba(1, 8, 20, 0.34);
  backdrop-filter: blur(20px);
}

.history-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.history-header h2 {
  margin: 6px 0 0;
  font-size: 20px;
}

.history-list {
  display: grid;
  gap: 10px;
  overflow: auto;
  min-height: 0;
  padding-right: 4px;
}

.history-item {
  display: grid;
  gap: 6px;
  width: 100%;
  padding: 14px 15px;
  border: 1px solid rgba(148, 163, 184, 0.12);
  border-radius: 18px;
  text-align: left;
  color: var(--sa-text);
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
}

.history-item.active {
  border-color: rgba(110, 231, 249, 0.5);
  background: rgba(110, 231, 249, 0.08);
}

.history-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.history-item strong,
.history-item small,
.history-meta {
  display: block;
}

.history-item strong {
  font-size: 14px;
  line-height: 1.5;
}

.history-item small,
.history-meta {
  color: var(--sa-text-soft);
  line-height: 1.5;
}

.history-time {
  color: var(--sa-brand-warm);
  font-size: 12px;
}

.history-badge {
  padding: 2px 8px;
  font-size: 11px;
  color: #082f49;
  background: linear-gradient(135deg, #fce7a5, #6ee7f9);
}

.history-meta {
  font-size: 12px;
}

.history-empty {
  padding: 12px 0 4px;
  color: var(--sa-text-soft);
  line-height: 1.7;
}

.hero-panel {
  display: grid;
  gap: 20px;
  align-content: start;
  padding: 24px 22px 20px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), transparent),
    radial-gradient(circle at top left, rgba(110, 231, 249, 0.08), transparent 42%);
}

.hero-copy {
  display: grid;
  gap: 10px;
}

.hero-copy h2,
.hero-copy p {
  margin: 0;
}

.hero-copy h2 {
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.hero-text {
  font-size: 14px;
  line-height: 1.7;
  color: var(--sa-text-soft);
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.quick-action {
  border: 1px solid rgba(249, 198, 110, 0.2);
  padding: 10px 14px;
  font: inherit;
  color: var(--sa-text);
  background: rgba(255, 255, 255, 0.05);
  cursor: pointer;
}

.messages {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  height: 100%;
  padding: 20px 22px;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(110, 231, 249, 0.34) transparent;
}

.message {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 12px;
  align-items: start;
  max-width: 100%;
}

.role-user.message {
  grid-template-columns: minmax(0, 1fr) 40px;
}

.role-user {
  justify-items: end;
}

.role-assistant {
  justify-items: start;
}

.role-user .avatar {
  order: 2;
}

.role-user .bubble {
  order: 1;
  margin-left: auto;
}

.bubble-area {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  width: 100%;
}

.agent-cards {
  display: grid;
  gap: 10px;
  width: 100%;
}

.agent-cards.agent-count-2 {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.agent-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 15px;
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.12);
  background: var(--sa-assistant-bubble);
  min-width: 0;
}

.agent-card[data-agent-id='planner'] {
  border-color: rgba(110, 231, 249, 0.25);
}

.agent-card[data-agent-id='reviewer'] {
  border-color: rgba(249, 198, 110, 0.25);
}

.agent-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.agent-tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.agent-card[data-agent-id='planner'] .agent-tag {
  color: #082f49;
  background: linear-gradient(135deg, rgba(110, 231, 249, 0.7), rgba(56, 189, 248, 0.7));
}

.agent-card[data-agent-id='reviewer'] .agent-tag {
  color: #4a2d00;
  background: linear-gradient(135deg, rgba(249, 198, 110, 0.7), rgba(252, 231, 165, 0.7));
}

.agent-streaming-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  color: #082f49;
  background: linear-gradient(135deg, #fce7a5, #6ee7f9);
  animation: badge-pulse 1.6s ease-in-out infinite;
}

.agent-card-body {
  line-height: 1.78;
  font-size: 14px;
}

.agent-card-body p {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.avatar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 15px;
  font-size: 13px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.08);
}

.role-user .avatar {
  color: #5f3700;
  background: rgba(255, 243, 199, 0.94);
}

.bubble {
  position: relative;
  width: fit-content;
  max-width: min(100%, 85%);
  padding: 15px 16px;
  border-radius: 22px;
  line-height: 1.78;
  font-size: 14px;
  border: 1px solid rgba(148, 163, 184, 0.12);
}

.role-user .bubble {
  color: #4a2d00;
  background: var(--sa-user-bubble);
}

.role-assistant .bubble {
  background: var(--sa-assistant-bubble);
}

.bubble p {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.cursor {
  display: inline-block;
  width: 10px;
  height: 1.05em;
  margin-left: 4px;
  vertical-align: text-bottom;
  border-radius: 999px;
  background: linear-gradient(180deg, #fce7a5, #6ee7f9);
  animation: blink 0.9s steps(2, jump-none) infinite;
}

.composer {
  display: grid;
  gap: 12px;
  align-content: start;
  min-height: 0;
  padding: 18px 22px 22px;
  border-top: 1px solid rgba(148, 163, 184, 0.12);
  background: rgba(4, 11, 22, 0.46);
  box-shadow: 0 -18px 40px rgba(4, 11, 22, 0.16);
  backdrop-filter: blur(18px);
}

.composer-input {
  width: 100%;
  min-height: 132px;
  max-height: min(220px, 32dvh);
  resize: none;
  overflow: auto;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 22px;
  padding: 15px 16px;
  font: inherit;
  line-height: 1.7;
  color: var(--sa-text);
  background: rgba(8, 17, 31, 0.86);
  outline: none;
  scrollbar-width: thin;
  scrollbar-color: rgba(249, 198, 110, 0.32) transparent;
}

.composer-input::placeholder {
  color: var(--sa-text-soft);
}

.composer-input:focus {
  border-color: rgba(110, 231, 249, 0.45);
  box-shadow: 0 0 0 4px rgba(110, 231, 249, 0.1);
}

.composer-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.composer-tip {
  margin: 0;
  color: var(--sa-text-soft);
  font-size: 12px;
}

.send-button {
  min-width: 118px;
  border: 0;
  padding: 12px 18px;
  font: inherit;
  font-weight: 700;
  color: #082f49;
  cursor: pointer;
  background: linear-gradient(135deg, #fce7a5, #6ee7f9 52%, #38bdf8);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.messages::-webkit-scrollbar,
.composer-input::-webkit-scrollbar,
.history-list::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.messages::-webkit-scrollbar-track,
.composer-input::-webkit-scrollbar-track,
.history-list::-webkit-scrollbar-track {
  background: transparent;
}

.messages::-webkit-scrollbar-thumb,
.composer-input::-webkit-scrollbar-thumb,
.history-list::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background-clip: padding-box;
}

.messages::-webkit-scrollbar-thumb,
.history-list::-webkit-scrollbar-thumb {
  background-color: rgba(110, 231, 249, 0.34);
}

.composer-input::-webkit-scrollbar-thumb {
  background-color: rgba(249, 198, 110, 0.32);
}

@keyframes blink {
  50% {
    opacity: 0.18;
  }
}

@keyframes badge-pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.55;
  }
}

@keyframes dock-orb-enter {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.9);
    filter: saturate(0.8);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: saturate(1);
  }
}

@keyframes dock-orb-leave {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: saturate(1);
  }

  to {
    opacity: 0;
    transform: translateY(8px) scale(0.82);
    filter: saturate(0.9);
  }
}

@keyframes assistant-panel-enter {
  from {
    opacity: 0;
    filter: brightness(1.08) saturate(0.92);
  }

  to {
    opacity: 1;
    filter: brightness(1) saturate(1);
  }
}

@keyframes assistant-panel-leave {
  from {
    opacity: 1;
    filter: brightness(1) saturate(1);
  }

  to {
    opacity: 0;
    filter: brightness(1.04) saturate(0.94);
  }
}

@keyframes pulse {
  70% {
    transform: scale(1.18);
    opacity: 0;
  }

  100% {
    opacity: 0;
  }
}

@media (max-width: 900px) {
  .widget-shell.mode-immersive {
    inset: 12px;
    max-width: calc(100vw - 24px);
    grid-template-columns: 1fr;
    grid-template-rows: auto auto minmax(0, 1fr) auto;
  }

  .widget-shell.mode-immersive .hero-panel {
    border-right: none;
    border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  }
}

@media (max-width: 640px) {
  .dock-orb {
    right: 16px;
    bottom: 16px;
  }

  .widget-shell,
  .widget-shell.mode-collab,
  .widget-shell.mode-immersive {
    inset: 0;
    width: 100vw;
    max-width: 100vw;
    height: 100dvh;
    max-height: 100dvh;
    min-height: 100dvh;
    border-radius: 0;
    transform: none !important;
  }

  .history-panel {
    top: 74px;
    right: 12px;
    width: calc(100% - 24px);
    max-height: calc(100% - 96px);
  }

  .widget-header,
  .hero-panel,
  .messages,
  .composer {
    padding-left: 16px;
    padding-right: 16px;
  }

  .header-actions,
  .composer-actions,
  .history-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .send-button {
    width: 100%;
  }

  .agent-cards.agent-count-2 {
    grid-template-columns: 1fr;
  }
}
</style>
