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

export interface WidgetMountOptions {
  container?: Element | string;
  title?: string;
  greeting?: string;
  placeholder?: string;
}
