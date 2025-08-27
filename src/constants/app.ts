export const APP_CONFIG = {
  DEFAULT_MODEL: 'llama-3.1-8b-instant',
  API_BASE_URL: 'https://api.groq.com/openai/v1',
  MAX_TOKENS: 1024,
  TEMPERATURE: 0.7,
  STORAGE_KEYS: {
    API_KEY: 'groq_api_key',
    SELECTED_MODEL: 'selected_model',
    CHAT_MESSAGES: 'chat_messages'
  }
} as const;

export const UI_CONSTANTS = {
  MESSAGES: {
    EMPTY_CHAT_TITLE: 'How can I help you today?',
    EMPTY_CHAT_DESCRIPTION: 'Ask me anything - I\'m here to help with questions, creative tasks, problem-solving, and more.',
    THINKING: 'AI is thinking...',
    API_KEY_UPDATED: 'API key updated',
    CHAT_CLEARED: 'Chat cleared',
    MODEL_SWITCHED: (modelName: string) => `Switched to ${modelName}`,
    FAILED_TO_SEND: 'Failed to send message',
    FAILED_TO_LOAD_MODELS: 'Failed to load available models',
    NO_RESPONSE: 'Sorry, I could not generate a response.',
    API_REQUEST_FAILED: 'Failed to get AI response. Please check your connection and try again.'
  },
  PLACEHOLDERS: {
    INPUT: 'How can I help you today?',
    API_KEY: 'Enter your Groq API key'
  }
} as const;

export const MODEL_PRIORITY_LIST = [
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
  'deepseek-r1-distill-llama-70b',
  'meta-llama/llama-4-maverick-17b-128e-instruct',
  'meta-llama/llama-4-scout-17b-16e-instruct',
  'compound-beta',
  'llama3-70b-8192',
  'llama3-8b-8192',
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'qwen/qwen3-32b',
  'gemma2-9b-it',
  'compound-beta-mini',
  'moonshotai/kimi-k2-instruct',
  'allam-2-7b'
] as const;