import type { Ref } from 'vue';
import type {
  PushCardCloseReason,
  PushCardPayload,
  PushCardRenderer,
  PushCardRenderCleanup,
} from '../types';
import type { RuntimeSandbox } from '../utils/runtimeSandbox';

interface UsePushCardsOptions {
  anchorRef: Ref<HTMLElement | null>;
  layerRef: Ref<HTMLElement | null>;
  sandbox: RuntimeSandbox;
  openAssistant: () => void;
}

interface ActivePushCard {
  id: string;
  payload: PushCardPayload;
  host: HTMLElement;
  cleanup?: PushCardRenderCleanup;
}

const DEFAULT_PUSH_CARD_TYPE = 'default';
const DEFAULT_AUTO_CLOSE_MS = 5200;
const DEFAULT_GAP = 14;
const EDGE_MARGIN = 16;

const renderers = new Map<string, PushCardRenderer>();

export function registerPushCardRenderer(
  type: string,
  renderer: PushCardRenderer,
) {
  renderers.set(type, renderer);

  return () => {
    if (renderers.get(type) === renderer) {
      renderers.delete(type);
    }
  };
}

function createDefaultPushCard(payload: PushCardPayload) {
  const button = document.createElement('button');
  button.className = 'push-card-default';
  button.type = 'button';

  const data = isDefaultPushCardData(payload.data) ? payload.data : undefined;
  const title = data?.title ?? '云宝助手';
  const content =
    data?.content ?? '智能客服/盘古Doer已升级为云宝助手，欢迎体验!';

  const titleEl = document.createElement('strong');
  titleEl.textContent = title;

  const contentEl = document.createElement('span');
  contentEl.textContent = content;

  button.append(titleEl, contentEl);
  return button;
}

function isDefaultPushCardData(
  value: unknown,
): value is { title?: string; content?: string } {
  return typeof value === 'object' && value !== null;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getPayloadId(payload: PushCardPayload) {
  return (
    payload.id ??
    `push-card-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
  );
}

function getRenderer(payload: PushCardPayload) {
  return renderers.get(payload.type) ?? renderers.get(DEFAULT_PUSH_CARD_TYPE);
}

registerPushCardRenderer(
  DEFAULT_PUSH_CARD_TYPE,
  ({ container, payload, openAssistant }) => {
    const element = createDefaultPushCard(payload);
    element.addEventListener('click', openAssistant);
    container.appendChild(element);

    return () => {
      element.removeEventListener('click', openAssistant);
    };
  },
);

export function usePushCards({
  anchorRef,
  layerRef,
  sandbox,
  openAssistant,
}: UsePushCardsOptions) {
  let activeCard: ActivePushCard | null = null;
  const cards = new Set<ActivePushCard>();

  function destroyCard(card: ActivePushCard) {
    cards.delete(card);
    card.cleanup?.();
    card.host.remove();
  }

  function updatePosition() {
    const anchor = anchorRef.value;
    const layer = layerRef.value;
    const card = activeCard;
    const host = card?.host;

    if (!anchor || !layer || !host) {
      return;
    }

    const anchorRect = anchor.getBoundingClientRect();
    const hostRect = host.getBoundingClientRect();
    const placement = card.payload.placement ?? 'left';

    let left = anchorRect.left - hostRect.width - DEFAULT_GAP;
    let top = anchorRect.top + (anchorRect.height - hostRect.height) / 2;

    if (placement === 'top' || left < EDGE_MARGIN) {
      left = anchorRect.right - hostRect.width;
      top = anchorRect.top - hostRect.height - DEFAULT_GAP;
      host.dataset.placement = 'top';
    } else {
      host.dataset.placement = 'left';
    }

    const maxLeft = Math.max(
      EDGE_MARGIN,
      window.innerWidth - hostRect.width - EDGE_MARGIN,
    );
    const maxTop = Math.max(
      EDGE_MARGIN,
      window.innerHeight - hostRect.height - EDGE_MARGIN,
    );

    host.style.transform = `translate3d(${clamp(left, EDGE_MARGIN, maxLeft)}px, ${clamp(top, EDGE_MARGIN, maxTop)}px, 0)`;
  }

  function closePushCard(reason: PushCardCloseReason = 'manual') {
    const card = activeCard;
    if (!card) {
      return;
    }

    activeCard = null;
    card.host.dataset.state = 'leaving';

    sandbox.setTimeout(() => {
      destroyCard(card);
    }, 180);

    card.host.dispatchEvent(
      new CustomEvent('smart-assistant-push-card-close', {
        detail: { reason, payload: card.payload },
      }),
    );
  }

  function openAssistantFromCard() {
    closePushCard('open-assistant');
    openAssistant();
  }

  function showPushCard(payload: PushCardPayload) {
    const layer = layerRef.value;
    if (!layer) {
      return;
    }

    closePushCard('replace');

    const renderer = getRenderer(payload);
    if (!renderer) {
      return;
    }

    const host = document.createElement('div');
    host.className = 'push-card-host';
    host.dataset.state = 'measuring';
    host.dataset.cardType = payload.type;
    host.dataset.placement = payload.placement ?? 'left';
    layer.appendChild(host);

    const card: ActivePushCard = {
      id: getPayloadId(payload),
      payload,
      host,
    };
    activeCard = card;
    cards.add(card);

    const cleanup = renderer({
      container: host,
      payload,
      data: payload.data,
      close: closePushCard,
      openAssistant: openAssistantFromCard,
      updatePosition,
    });

    if (typeof cleanup === 'function') {
      card.cleanup = cleanup;
    }

    updatePosition();
    host.dataset.state = 'entering';

    sandbox.requestAnimationFrame(() => {
      updatePosition();
      host.dataset.state = 'active';
    });

    if (!payload.persist) {
      sandbox.setTimeout(() => {
        if (activeCard?.id === card.id) {
          closePushCard('timeout');
        }
      }, payload.autoCloseMs ?? DEFAULT_AUTO_CLOSE_MS);
    }
  }

  function cleanupPushCards() {
    activeCard = null;
    for (const card of [...cards]) {
      destroyCard(card);
    }
  }

  sandbox.addEventListener(window, 'resize', updatePosition);
  sandbox.addEventListener(window, 'scroll', updatePosition, true);

  return {
    showPushCard,
    closePushCard,
    updatePosition,
    cleanupPushCards,
  };
}
