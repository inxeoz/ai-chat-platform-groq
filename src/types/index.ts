export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface GroqModel {
  id: string;
  name: string;
  description: string;
  context_window?: number;
  max_completion_tokens?: number;
  owned_by?: string;
}

export interface GroqModelApiResponse {
  object: "list";
  data: {
    id: string;
    object: "model";
    created: number;
    owned_by: string;
    active: boolean;
    context_window: number;
    public_apps: null | any;
    max_completion_tokens: number;
  }[];
}

export interface GroqResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  selectedModel: string;
  apiKey: string;
  availableModels: GroqModel[];
  modelsLoading: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

export interface ModelDisplayInfo {
  name: string;
  description: string;
}

export type MessageRole = 'user' | 'assistant';
export type LoadingState = boolean;
export type ModelId = string;