import { computed, reactive, ref, watch } from 'vue';
import { createChatStream } from '../services/chatStream';
import type {
  AssistantAnswer,
  ChatMessage,
  ChatSessionHistoryItem,
} from '../types';
import { createId } from '../utils/id';
import type { RuntimeSandbox } from '../utils/runtimeSandbox';

const CURRENT_SESSION_STORAGE_KEY = 'smart-assistant-current-session-id';
const SESSION_STORAGE_KEY = 'smart-assistant-history-sessions';
const FALLBACK_SESSION_TITLE = '新对话';
const SESSION_LIMIT = 30;

interface UseChatOptions {
  sandbox?: RuntimeSandbox;
}

interface StoredChatSession {
  id: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
}

export function useChat(initialGreeting: string, options: UseChatOptions = {}) {
  const bootstrap = loadInitialState(initialGreeting);
  const messages = ref<ChatMessage[]>(bootstrap.messages);
  const pending = ref(false);
  const currentSessionId = ref(bootstrap.sessionId);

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

  watch(
    messages,
    (value) => {
      persistSession(currentSessionId.value, value, initialGreeting);
    },
    { deep: true },
  );

  async function sendMessage(content: string) {
    const trimmed = content.trim();
    if (!trimmed || pending.value) {
      return;
    }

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
    pending.value = true;
    const requestController =
      options.sandbox?.createAbortController() ?? new AbortController();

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

    try {
      for await (const part of createChatStream(
        trimmed,
        2,
        requestController.signal,
      )) {
        if (part.type === 'chunk') {
          const agentId = part.agentId ?? 'default';
          const agentName = part.agentName ?? 'AI';
          const answer = ensureAnswer(agentId, agentName);

          if (part.field === 'think' && part.content) {
            answer.think += part.content;
          } else if (part.content) {
            answer.content += part.content;
          }

          if (part.source) {
            answer.source = part.source;
          }
        }

        if (part.type === 'done' && part.agentId) {
          const answer = assistantMessage.answers!.find((a) => a.agentId === part.agentId);
          if (answer) {
            answer.streaming = false;
          }
        }

        if (part.type === 'done' && !part.agentId) {
          assistantMessage.streaming = false;
        }
      }
    } catch (error) {
      if (!isAbortError(error) && assistantMessage.answers!.length === 0) {
        assistantMessage.content = '服务暂时不可用，请确认后端服务已经启动。';
      }
    } finally {
      options.sandbox?.releaseAbortController(requestController);
      assistantMessage.streaming = false;
      for (const answer of assistantMessage.answers ?? []) {
        answer.streaming = false;
      }
      pending.value = false;
      persistSession(currentSessionId.value, messages.value, initialGreeting);
    }
  }

  function openSession(sessionId: string) {
    if (pending.value) {
      return;
    }

    const session = loadStoredSessions().find((item) => item.id === sessionId);
    if (!session) {
      return;
    }

    currentSessionId.value = session.id;
    persistCurrentSessionId(session.id);
    messages.value = cloneMessages(session.messages, initialGreeting);
  }

  function startNewSession() {
    if (pending.value) {
      return;
    }

    const session = createEmptySession(initialGreeting);
    currentSessionId.value = session.id;
    persistCurrentSessionId(session.id);
    messages.value = cloneMessages(session.messages, initialGreeting);
    persistSession(session.id, session.messages, initialGreeting);
  }

  return {
    currentSessionId,
    messages,
    pending,
    sendMessage,
    sessionHistory,
    openSession,
    startNewSession,
  };
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === 'AbortError';
}

function loadInitialState(initialGreeting: string) {
  if (typeof window === 'undefined') {
    const session = createEmptySession(initialGreeting);
    return {
      sessionId: session.id,
      messages: session.messages,
    };
  }

  const sessions = loadStoredSessions();
  const currentSessionId = window.localStorage.getItem(CURRENT_SESSION_STORAGE_KEY);
  const currentSession = sessions.find((session) => session.id === currentSessionId);

  if (currentSession) {
    return {
      sessionId: currentSession.id,
      messages: cloneMessages(currentSession.messages, initialGreeting),
    };
  }

  const latestSession = [...sessions].sort((left, right) => right.updatedAt - left.updatedAt)[0];
  if (latestSession) {
    persistCurrentSessionId(latestSession.id);
    return {
      sessionId: latestSession.id,
      messages: cloneMessages(latestSession.messages, initialGreeting),
    };
  }

  const session = createEmptySession(initialGreeting);
  persistSession(session.id, session.messages, initialGreeting);
  persistCurrentSessionId(session.id);

  return {
    sessionId: session.id,
    messages: session.messages,
  };
}

function loadStoredSessions(): StoredChatSession[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map(normalizeSession)
      .filter((session): session is StoredChatSession => session !== null);
  } catch {
    return [];
  }
}

function persistSession(sessionId: string, messages: ChatMessage[], initialGreeting: string) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const sessions = loadStoredSessions();
    const now = Date.now();
    const normalizedMessages = cloneMessages(messages, initialGreeting);
    const existingIndex = sessions.findIndex((session) => session.id === sessionId);
    const baseSession =
      existingIndex >= 0
        ? sessions[existingIndex]
        : {
          id: sessionId,
          createdAt: normalizedMessages[0]?.createdAt ?? now,
          updatedAt: now,
          messages: [],
        };

    const nextSession: StoredChatSession = {
      id: sessionId,
      createdAt: baseSession.createdAt,
      updatedAt: normalizedMessages.at(-1)?.createdAt ?? now,
      messages: normalizedMessages,
    };

    if (existingIndex >= 0) {
      sessions.splice(existingIndex, 1, nextSession);
    } else {
      sessions.unshift(nextSession);
    }

    const trimmedSessions = sessions
      .sort((left, right) => right.updatedAt - left.updatedAt)
      .slice(0, SESSION_LIMIT);

    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(trimmedSessions));
    persistCurrentSessionId(sessionId);
  } catch {
    // Ignore storage errors and keep the chat usable.
  }
}

function persistCurrentSessionId(sessionId: string) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(CURRENT_SESSION_STORAGE_KEY, sessionId);
  } catch {
    // Ignore storage errors and keep the chat usable.
  }
}

function createEmptySession(initialGreeting: string): StoredChatSession {
  const greetingMessage = createGreetingMessage(initialGreeting);
  return {
    id: createId(),
    createdAt: greetingMessage.createdAt,
    updatedAt: greetingMessage.createdAt,
    messages: [greetingMessage],
  };
}

function createGreetingMessage(initialGreeting: string): ChatMessage {
  return {
    id: createId(),
    role: 'assistant',
    content: initialGreeting,
    createdAt: Date.now(),
  };
}

function cloneMessages(messages: ChatMessage[], initialGreeting: string): ChatMessage[] {
  const normalized = messages
    .map(normalizeMessage)
    .filter((message): message is ChatMessage => message !== null);

  if (normalized.length > 0) {
    return normalized;
  }

  return [createGreetingMessage(initialGreeting)];
}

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

function normalizeMessage(value: unknown): ChatMessage | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const candidate = value as Partial<ChatMessage>;
  if (
    (candidate.role !== 'assistant' && candidate.role !== 'user') ||
    typeof candidate.content !== 'string' ||
    typeof candidate.createdAt !== 'number'
  ) {
    return null;
  }

  const answers: AssistantAnswer[] = Array.isArray(candidate.answers)
    ? candidate.answers
      .filter(
        (a: unknown): a is AssistantAnswer =>
          a !== null &&
          typeof a === 'object' &&
          typeof (a as AssistantAnswer).agentId === 'string' &&
          typeof (a as AssistantAnswer).content === 'string',
      )
      .map((a: AssistantAnswer) => ({
        id: typeof a.id === 'string' ? a.id : createId(),
        agentId: a.agentId,
        agentName: typeof a.agentName === 'string' ? a.agentName : 'AI',
        think: typeof a.think === 'string' ? a.think : '',
        content: a.content,
        source: Array.isArray(a.source) ? a.source : [],
        streaming: false,
      }))
    : [];

  return {
    id: typeof candidate.id === 'string' ? candidate.id : createId(),
    role: candidate.role,
    content: candidate.content,
    createdAt: candidate.createdAt,
    streaming: false,
    answers: answers.length > 0 ? answers : undefined,
  };
}

function getSessionTitle(messages: ChatMessage[]) {
  const firstUserMessage = messages.find((message) => message.role === 'user')?.content.trim();
  if (!firstUserMessage) {
    return FALLBACK_SESSION_TITLE;
  }

  return firstUserMessage.length > 24
    ? `${firstUserMessage.slice(0, 24).trim()}...`
    : firstUserMessage;
}
