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
import { usePushCards } from '../composables/usePushCards';
import type { ChatSessionHistoryItem, PushCardPayload } from '../types';
import { createRuntimeSandbox } from '../utils/runtimeSandbox';

type AssistantMode = 'dock' | 'collab' | 'immersive';
type ScrollToBehavior = 'auto' | 'smooth';

const DOCK_PROMPT_FIRST_DELAY_MS = 1800;
const DOCK_PROMPT_INTERVAL_MS = 10000;
const DOCK_PROMPT_VISIBLE_MS = 5200;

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
const dockOrbRef = ref<HTMLElement | null>(null);
const pushCardLayerRef = ref<HTMLElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);
const messagesRef = ref<HTMLElement | null>(null);
const position = ref({ x: 0, y: 0 });
const runtimeSandbox = createRuntimeSandbox();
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
} = useChat(props.greeting, { sandbox: runtimeSandbox });

const {
  showPushCard,
  closePushCard,
  updatePosition: updatePushCardPosition,
  cleanupPushCards,
} = usePushCards({
  anchorRef: dockOrbRef,
  layerRef: pushCardLayerRef,
  sandbox: runtimeSandbox,
  openAssistant: openCollabMode,
});

const canSend = computed(() => draft.value.trim().length > 0 && !pending.value);
const showHeroPanel = computed(
  () =>
    messages.value.length <= 1 &&
    draft.value.trim().length === 0 &&
    !pending.value,
);
const historyItems = computed(() =>
  sessionHistory.value.map((item) => ({
    ...item,
    active: item.id === currentSessionId.value,
  })),
);

const modeLabel = computed(() => {
  if (mode.value === 'immersive') {
    return '沉浸模式';
  }

  if (mode.value === 'collab') {
    return '协作模式';
  }

  return '待命中';
});

function openCollabMode() {
  closePushCard('open-assistant');
  mode.value = 'collab';
  runtimeSandbox.requestAnimationFrame(() => {
    ensurePosition();
    scrollToBottom('smooth');
  });
}

function toggleImmersiveMode() {
  mode.value = mode.value === 'immersive' ? 'collab' : 'immersive';
  runtimeSandbox.requestAnimationFrame(() => {
    ensurePosition();
    scrollToBottom('auto');
  });
}

function minimizeToDock() {
  showHistoryPanel.value = false;
  mode.value = 'dock';
}

function revealDockPrompt() {
  if (mode.value !== 'dock') {
    closePushCard('manual');
    return;
  }

  const payload: PushCardPayload<{ title: string; content: string }> = {
    type: 'default',
    data: {
      title: '云宝助手',
      content: '智能客服/盘古Doer已升级为云宝助手，欢迎体验!',
    },
    autoCloseMs: DOCK_PROMPT_VISIBLE_MS,
  };

  showPushCard(payload);
}

function startDockPromptLoop() {
  runtimeSandbox.setTimeout(revealDockPrompt, DOCK_PROMPT_FIRST_DELAY_MS);
  runtimeSandbox.setInterval(revealDockPrompt, DOCK_PROMPT_INTERVAL_MS);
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

function handleWindowPointerMove(event: Event) {
  onGlobalPointerMove(event as PointerEvent);
}

function handleWindowPointerEnd(event: Event) {
  stopDragging(event as PointerEvent);
}

function handlePushCardEvent(event: Event) {
  const payload = (event as CustomEvent<PushCardPayload>).detail;
  if (!payload) {
    return;
  }

  if (mode.value !== 'dock') {
    closePushCard('manual');
    return;
  }

  showPushCard(payload);
}

function scrollToBottom(behavior: ScrollToBehavior) {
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
      closePushCard('manual');
      runtimeSandbox.requestAnimationFrame(() => {
        ensurePosition();
        scrollToBottom('auto');
      });
    }
  },
);

onMounted(() => {
  ensurePosition();
  startDockPromptLoop();
  runtimeSandbox.addEventListener(window, 'resize', ensurePosition);
  runtimeSandbox.addEventListener(window, 'resize', updatePushCardPosition);
  runtimeSandbox.addEventListener(
    window,
    'smart-assistant:push-card',
    handlePushCardEvent,
  );
  runtimeSandbox.addEventListener(
    window,
    'pointermove',
    handleWindowPointerMove,
  );
  runtimeSandbox.addEventListener(window, 'pointerup', handleWindowPointerEnd);
  runtimeSandbox.addEventListener(
    window,
    'pointercancel',
    handleWindowPointerEnd,
  );
});

onBeforeUnmount(() => {
  cleanupPushCards();
  runtimeSandbox.cleanup();
});
</script>

<template>
  <div class="assistant-root">
    <div ref="pushCardLayerRef" class="push-card-layer"></div>

    <Transition name="assistant-shell" mode="out-in" appear>
      <button
        v-if="mode === 'dock'"
        key="dock"
        ref="dockOrbRef"
        class="dock-orb"
        type="button"
        @click="openCollabMode"
      >
        <span class="dock-orb-core"></span>
        <span class="dock-orb-ring"></span>
        <span class="dock-copy">
          <strong>AI</strong>
          <small>点击进入协作模式</small>
        </span>
      </button>

      <section
        v-else
        key="panel"
        ref="panelRef"
        class="widget-shell"
        :class="[`mode-${mode}`, { 'has-hero': showHeroPanel }]"
        :style="
          mode === 'collab'
            ? {
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
              }
            : undefined
        "
      >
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
            <button
              class="icon-button"
              type="button"
              title="历史记录"
              @click="toggleHistoryPanel"
            >
              历史
            </button>
            <button
              class="icon-button"
              type="button"
              :title="mode === 'immersive' ? '切回协作模式' : '切换沉浸模式'"
              @click="toggleImmersiveMode"
            >
              {{ mode === 'immersive' ? '协作' : '沉浸' }}
            </button>
            <button
              class="icon-button ghost"
              type="button"
              title="收起"
              @click="minimizeToDock"
            >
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
              <button
                class="icon-button"
                type="button"
                title="新建对话"
                @click="createNewConversation"
              >
                新对话
              </button>
              <button
                class="icon-button ghost"
                type="button"
                title="关闭历史记录"
                @click="toggleHistoryPanel"
              >
                关闭
              </button>
            </div>
          </div>

          <div v-if="historyItems.length > 0" class="history-list">
            <button
              v-for="item in historyItems"
              :key="item.id"
              class="history-item"
              :class="{ active: item.active }"
              type="button"
              @click="openHistoryItem(item)"
            >
              <div class="history-item-top">
                <span class="history-time">{{
                  formatHistoryTime(item.updatedAt)
                }}</span>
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
            <button
              v-for="item in QUICK_ACTIONS"
              :key="item"
              class="quick-action"
              type="button"
              @click="applyQuickAction(item)"
            >
              {{ item }}
            </button>
          </div>
        </section>

        <main ref="messagesRef" class="messages">
          <article
            v-for="message in messages"
            :key="message.id"
            class="message"
            :class="`role-${message.role}`"
            :data-message-id="message.id"
          >
            <div class="avatar">
              {{ message.role === 'assistant' ? 'AI' : '你' }}
            </div>
            <div class="bubble-area">
              <template v-if="message.answers && message.answers.length > 0">
                <div
                  class="agent-cards"
                  :class="`agent-count-${message.answers.length}`"
                >
                  <div
                    v-for="answer in message.answers"
                    :key="answer.id"
                    class="agent-card"
                    :data-agent-id="answer.agentId"
                  >
                    <div class="agent-card-header">
                      <span class="agent-tag">{{ answer.agentName }}</span>
                      <span
                        v-if="answer.streaming"
                        class="agent-streaming-badge"
                        >生成中</span
                      >
                    </div>
                    <div class="agent-card-body">
                      <p>{{ answer.content }}</p>
                      <span
                        v-if="answer.streaming"
                        class="cursor"
                        aria-hidden="true"
                      ></span>
                    </div>
                  </div>
                </div>
              </template>
              <template v-else>
                <div class="bubble">
                  <p>{{ message.content }}</p>
                  <span
                    v-if="message.streaming"
                    class="cursor"
                    aria-hidden="true"
                  ></span>
                </div>
              </template>
            </div>
          </article>
        </main>

        <footer class="composer">
          <textarea
            v-model="draft"
            class="composer-input"
            :placeholder="placeholder"
            rows="5"
            @keydown="onKeydown"
          />
          <div class="composer-actions">
            <p class="composer-tip">
              {{
                pending
                  ? '内容正在逐字流入中...'
                  : 'Enter 发送，Shift + Enter 换行'
              }}
            </p>
            <button
              class="send-button"
              :disabled="!canSend"
              @click="handleSend"
            >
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
  --sa-ink: #172033;
  --sa-ink-strong: #0f172a;
  --sa-text: #f8fbff;
  --sa-text-soft: #9aa8ba;
  --sa-muted: #64748b;
  --sa-brand: #1fb6a6;
  --sa-brand-strong: #0f766e;
  --sa-brand-soft: rgba(31, 182, 166, 0.16);
  --sa-accent: #f59e0b;
  --sa-accent-soft: rgba(245, 158, 11, 0.18);
  --sa-panel-border: rgba(226, 232, 240, 0.58);
  --sa-assistant-bubble: rgba(255, 255, 255, 0.92);
  --sa-user-bubble: linear-gradient(135deg, #0f766e, #1fb6a6);
  --sa-surface: rgba(255, 255, 255, 0.86);
  --sa-surface-strong: rgba(255, 255, 255, 0.96);
  --sa-shadow: 0 24px 80px rgba(15, 23, 42, 0.2);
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
.push-card-host,
.widget-shell {
  pointer-events: auto;
}

.dock-orb {
  position: absolute;
  right: 24px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 156px;
  padding: 10px 14px 10px 10px;
  border: 1px solid rgba(226, 232, 240, 0.82);
  border-radius: 999px;
  color: var(--sa-ink);
  cursor: pointer;
  background: rgba(255, 255, 255, 0.9);
  box-shadow:
    0 18px 48px rgba(15, 23, 42, 0.18),
    0 2px 10px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(18px);
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    border-color 0.22s ease;
}

.dock-orb:hover {
  transform: translateY(-2px) scale(1.01);
  border-color: rgba(31, 182, 166, 0.42);
  box-shadow:
    0 24px 58px rgba(15, 23, 42, 0.2),
    0 0 0 5px rgba(31, 182, 166, 0.08);
}

.dock-orb-core,
.dock-orb-ring {
  width: 46px;
  height: 46px;
  border-radius: 999px;
}

.dock-orb-core {
  position: relative;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(135deg, #0f766e, #1fb6a6 58%, #f59e0b);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.38),
    0 10px 24px rgba(15, 118, 110, 0.28);
}

.dock-orb-core::after {
  content: 'AI';
  font-size: 13px;
  font-weight: 800;
}

.dock-orb-ring {
  position: absolute;
  left: 10px;
  border: 1px solid rgba(31, 182, 166, 0.3);
  animation: pulse 2.8s ease-out infinite;
}

.dock-copy {
  display: grid;
  gap: 2px;
  text-align: left;
}

.dock-copy strong {
  font-size: 15px;
  color: var(--sa-ink-strong);
}

.dock-copy small {
  max-width: 110px;
  overflow: hidden;
  color: var(--sa-muted);
  font-size: 12px;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.push-card-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.push-card-host {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: auto;
  will-change: transform;
}

.push-card-host[data-state='measuring'] {
  opacity: 0;
  visibility: hidden;
}

.push-card-host[data-state='entering'] {
  opacity: 0;
}

.push-card-host[data-state='active'] {
  opacity: 1;
  transition: opacity 0.22s ease;
}

.push-card-host[data-state='leaving'] {
  opacity: 0;
  transition: opacity 0.18s ease;
}

.push-card-host[data-state='entering'] > *,
.push-card-host[data-state='leaving'] > * {
  transform: translateX(8px) scale(0.98);
}

.push-card-host[data-state='active'] > * {
  transform: translateX(0) scale(1);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.push-card-default {
  position: relative;
  display: block;
  width: min(310px, calc(100vw - 32px));
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 8px;
  padding: 34px 36px 32px;
  color: var(--sa-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.96);
  box-shadow:
    0 18px 44px rgba(15, 23, 42, 0.14),
    0 4px 16px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(18px);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.push-card-default::after {
  position: absolute;
  top: 50%;
  right: -11px;
  width: 22px;
  height: 22px;
  border-top: 1px solid rgba(226, 232, 240, 0.9);
  border-right: 1px solid rgba(226, 232, 240, 0.9);
  content: '';
  background: rgba(255, 255, 255, 0.96);
  transform: translateY(-50%) rotate(45deg);
}

.push-card-host[data-placement='top'] .push-card-default::after {
  top: auto;
  right: 42px;
  bottom: -11px;
  transform: rotate(135deg);
}

.push-card-default:hover {
  transform: translateY(-2px);
  border-color: rgba(31, 182, 166, 0.36);
  box-shadow:
    0 22px 52px rgba(15, 23, 42, 0.16),
    0 0 0 4px rgba(31, 182, 166, 0.08);
}

.push-card-default strong,
.push-card-default span {
  position: relative;
  z-index: 1;
  display: block;
}

.push-card-default strong {
  margin-bottom: 10px;
  color: var(--sa-ink-strong);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
}

.push-card-default span {
  color: var(--sa-muted);
  font-size: 16px;
  line-height: 1.5;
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
  border-radius: 26px;
  overflow: hidden;
  color: var(--sa-ink);
  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.96),
      rgba(244, 248, 251, 0.92)
    ),
    #f8fafc;
  box-shadow: var(--sa-shadow);
  backdrop-filter: blur(22px);
}

.widget-shell > * {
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
  padding: 20px 22px 16px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.92),
      rgba(240, 253, 250, 0.76)
    ),
    var(--sa-surface-strong);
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
  color: var(--sa-ink-strong);
  font-size: 22px;
  line-height: 1.15;
}

.header-copy p {
  color: var(--sa-muted);
  font-size: 13px;
  line-height: 1.55;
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
  letter-spacing: 0;
  text-transform: uppercase;
  color: var(--sa-brand-strong);
  font-weight: 800;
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
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  font-size: 12px;
  color: var(--sa-brand-strong);
  background: var(--sa-brand-soft);
  border: 1px solid rgba(31, 182, 166, 0.22);
}

.status::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: currentColor;
  box-shadow: 0 0 0 4px rgba(31, 182, 166, 0.12);
}

.status[data-pending='true'] {
  color: #92400e;
  background: var(--sa-accent-soft);
  border-color: rgba(245, 158, 11, 0.28);
}

.icon-button {
  border: 1px solid rgba(203, 213, 225, 0.78);
  padding: 8px 11px;
  font: inherit;
  color: var(--sa-ink);
  background: rgba(255, 255, 255, 0.78);
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease,
    color 0.18s ease;
}

.icon-button:hover,
.quick-action:hover,
.history-item:hover {
  transform: translateY(-1px);
  border-color: rgba(31, 182, 166, 0.42);
  background: rgba(240, 253, 250, 0.9);
}

.icon-button.ghost {
  color: var(--sa-muted);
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
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 22px;
  color: var(--sa-ink);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.18);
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
  color: var(--sa-ink-strong);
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
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 16px;
  text-align: left;
  color: var(--sa-ink);
  background: rgba(248, 250, 252, 0.86);
  cursor: pointer;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease;
}

.history-item.active {
  border-color: rgba(31, 182, 166, 0.45);
  background: rgba(240, 253, 250, 0.96);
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
  color: var(--sa-muted);
  line-height: 1.5;
}

.history-time {
  color: var(--sa-accent);
  font-size: 12px;
}

.history-badge {
  padding: 2px 8px;
  font-size: 11px;
  color: var(--sa-brand-strong);
  background: var(--sa-brand-soft);
}

.history-meta {
  font-size: 12px;
}

.history-empty {
  padding: 12px 0 4px;
  color: var(--sa-muted);
  line-height: 1.7;
}

.hero-panel {
  display: grid;
  gap: 20px;
  align-content: start;
  padding: 22px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.78);
  background:
    linear-gradient(
      135deg,
      rgba(240, 253, 250, 0.86),
      rgba(255, 251, 235, 0.68)
    ),
    #ffffff;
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
  color: var(--sa-ink-strong);
  font-size: 24px;
  line-height: 1.22;
  letter-spacing: 0;
}

.hero-text {
  font-size: 14px;
  line-height: 1.7;
  color: var(--sa-muted);
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.quick-action {
  border: 1px solid rgba(203, 213, 225, 0.82);
  padding: 10px 14px;
  font: inherit;
  color: var(--sa-ink);
  background: rgba(255, 255, 255, 0.78);
  cursor: pointer;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease;
}

.messages {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
  height: 100%;
  padding: 20px 22px;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(31, 182, 166, 0.38) transparent;
  background:
    linear-gradient(
      180deg,
      rgba(248, 250, 252, 0.35),
      rgba(255, 255, 255, 0.12)
    ),
    rgba(248, 250, 252, 0.6);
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
  padding: 15px;
  border-radius: 16px;
  border: 1px solid rgba(226, 232, 240, 0.82);
  background: var(--sa-assistant-bubble);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
  min-width: 0;
}

.agent-card[data-agent-id='planner'] {
  border-color: rgba(31, 182, 166, 0.28);
}

.agent-card[data-agent-id='reviewer'] {
  border-color: rgba(245, 158, 11, 0.28);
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
  color: var(--sa-brand-strong);
  background: rgba(31, 182, 166, 0.14);
}

.agent-card[data-agent-id='reviewer'] .agent-tag {
  color: #92400e;
  background: rgba(245, 158, 11, 0.14);
}

.agent-streaming-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  color: #92400e;
  background: rgba(245, 158, 11, 0.16);
  animation: badge-pulse 1.6s ease-in-out infinite;
}

.agent-card-body {
  color: var(--sa-ink);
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
  border-radius: 14px;
  font-size: 13px;
  font-weight: 700;
  color: var(--sa-brand-strong);
  background: rgba(31, 182, 166, 0.12);
  border: 1px solid rgba(31, 182, 166, 0.16);
}

.role-user .avatar {
  color: #ffffff;
  background: linear-gradient(135deg, #0f766e, #1fb6a6);
  border-color: rgba(31, 182, 166, 0.22);
}

.bubble {
  position: relative;
  width: fit-content;
  max-width: min(100%, 85%);
  padding: 15px 16px;
  border-radius: 18px;
  line-height: 1.78;
  font-size: 14px;
  border: 1px solid rgba(226, 232, 240, 0.82);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
}

.role-user .bubble {
  color: #ffffff;
  background: var(--sa-user-bubble);
  border-color: rgba(15, 118, 110, 0.16);
}

.role-assistant .bubble {
  color: var(--sa-ink);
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
  background: linear-gradient(180deg, var(--sa-accent), var(--sa-brand));
  animation: blink 0.9s steps(2, jump-none) infinite;
}

.composer {
  display: grid;
  gap: 12px;
  align-content: start;
  min-height: 0;
  padding: 18px 22px 22px;
  border-top: 1px solid rgba(226, 232, 240, 0.78);
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 -18px 40px rgba(15, 23, 42, 0.05);
  backdrop-filter: blur(18px);
}

.composer-input {
  width: 100%;
  min-height: 132px;
  max-height: min(220px, 32dvh);
  resize: none;
  overflow: auto;
  border: 1px solid rgba(203, 213, 225, 0.86);
  border-radius: 18px;
  padding: 15px 16px;
  font: inherit;
  line-height: 1.7;
  color: var(--sa-ink);
  background: rgba(248, 250, 252, 0.92);
  outline: none;
  scrollbar-width: thin;
  scrollbar-color: rgba(31, 182, 166, 0.38) transparent;
}

.composer-input::placeholder {
  color: #94a3b8;
}

.composer-input:focus {
  border-color: rgba(31, 182, 166, 0.5);
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(31, 182, 166, 0.12);
}

.composer-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.composer-tip {
  margin: 0;
  color: var(--sa-muted);
  font-size: 12px;
}

.send-button {
  min-width: 118px;
  border: 0;
  padding: 12px 18px;
  font: inherit;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
  background: linear-gradient(135deg, #0f766e, #1fb6a6);
  box-shadow: 0 12px 24px rgba(15, 118, 110, 0.22);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    opacity 0.18s ease;
}

.send-button:not(:disabled):hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 30px rgba(15, 118, 110, 0.26);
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
  background-color: rgba(31, 182, 166, 0.38);
}

.composer-input::-webkit-scrollbar-thumb {
  background-color: rgba(31, 182, 166, 0.32);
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

  .push-card-default {
    padding: 22px 24px;
  }

  .push-card-default strong {
    font-size: 19px;
  }

  .push-card-default span {
    font-size: 14px;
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
