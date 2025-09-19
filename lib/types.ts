export interface User {
  userId: string;
  username: string;
  farcasterId?: string;
  creationTimestamp: Date;
}

export interface Conversation {
  conversationId: string;
  userId: string;
  timestamp: Date;
  userMessage: string;
  assistantResponse: string;
  context?: Record<string, any>;
}

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
  metadata?: {
    links?: string[];
    intent?: string;
    confidence?: number;
  };
}

export interface BaseResource {
  title: string;
  url: string;
  description: string;
  category: 'quickstart' | 'guide' | 'api' | 'tutorial';
  tags: string[];
}
