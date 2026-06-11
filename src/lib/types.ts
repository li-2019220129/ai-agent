export type ChatRole = 'assistant' | 'user';

export interface AssistantAnswer {
  id: string;
  agentId: string;
  agentName: string;
  think: string;
  content: string;
  source: string[];
  streaming?: boolean;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  streaming?: boolean;
  answers?: AssistantAnswer[];
}

export interface ChatSessionHistoryItem {
  id: string;
  title: string;
  preview: string;
  createdAt: number;
  updatedAt: number;
  messageCount: number;
}

export interface StreamChunk {
  type: 'chunk' | 'done';
  content?: string;
  agentId?: string;
  agentName?: string;
  field?: 'think' | 'content';
  source?: string[];
}

export type PushCardPlacement = 'left' | 'top';

export type PushCardCloseReason =
  | 'manual'
  | 'open-assistant'
  | 'replace'
  | 'timeout'
  | 'unmount';

export interface PushCardPayload<TData = unknown> {
  id?: string;
  type: string;
  data?: TData;
  autoCloseMs?: number;
  persist?: boolean;
  placement?: PushCardPlacement;
}

export interface PushCardRenderContext<TData = unknown> {
  container: HTMLElement;
  payload: PushCardPayload<TData>;
  data: TData | undefined;
  close: (reason?: PushCardCloseReason) => void;
  openAssistant: () => void;
  updatePosition: () => void;
}

export type PushCardRenderCleanup = () => void;

export type PushCardRenderer<TData = unknown> = (
  context: PushCardRenderContext<TData>,
) => void | PushCardRenderCleanup;

export interface WidgetMountOptions {
  container?: Element | string;
  title?: string;
  greeting?: string;
  placeholder?: string;
}
