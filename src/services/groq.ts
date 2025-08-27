import { Message, GroqModel, GroqModelApiResponse, GroqResponse, ApiError } from '../types';
import { generateModelDisplayInfo } from '../utils/modelHelpers';
import { APP_CONFIG, MODEL_PRIORITY_LIST, UI_CONSTANTS } from '../constants/app';

export { type Message, type GroqModel } from '../types';
export const DEFAULT_MODEL = APP_CONFIG.DEFAULT_MODEL;

export class GroqService {
  private apiKey: string;
  private baseUrl = APP_CONFIG.API_BASE_URL;

  constructor(apiKey: string) {
    if (!apiKey?.trim()) {
      throw new Error('API key is required');
    }
    this.apiKey = apiKey.trim();
  }

  private async handleApiError(response: Response): Promise<never> {
    let errorMessage = `API request failed: ${response.statusText}`;
    
    try {
      const errorData = await response.json();
      if (errorData.error?.message) {
        errorMessage = errorData.error.message;
      }
    } catch {
      // If we can't parse the error response, use the default message
    }
    
    const error: ApiError = {
      message: errorMessage,
      status: response.status
    };
    
    throw error;
  }

  async fetchAvailableModels(): Promise<GroqModel[]> {
    try {
      const response = await fetch(`${this.baseUrl}/models`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        await this.handleApiError(response);
      }

      const data: GroqModelApiResponse = await response.json();
      
      const chatModels = this.processModelsData(data);
      return this.sortModelsByPriority(chatModels);
    } catch (error) {
      console.error('Error fetching models:', error);
      return this.getFallbackModels();
    }
  }

  private processModelsData(data: GroqModelApiResponse): GroqModel[] {
    return data.data
      .filter(model => 
        model.active && 
        !model.id.includes('whisper') && 
        !model.id.includes('tts') &&
        !model.id.includes('guard') &&
        !model.id.includes('prompt-guard') &&
        !model.id.includes('distil-whisper')
      )
      .map(model => {
        const { name, description } = generateModelDisplayInfo(model.id, model.owned_by);
        return {
          id: model.id,
          name,
          description,
          context_window: model.context_window,
          max_completion_tokens: model.max_completion_tokens,
          owned_by: model.owned_by
        };
      });
  }

  private sortModelsByPriority(models: GroqModel[]): GroqModel[] {
    return models.sort((a, b) => {
      const aIndex = MODEL_PRIORITY_LIST.indexOf(a.id as any);
      const bIndex = MODEL_PRIORITY_LIST.indexOf(b.id as any);
      
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      
      return a.name.localeCompare(b.name);
    });
  }

  private getFallbackModels(): GroqModel[] {
    return [
      {
        id: 'llama-3.1-8b-instant',
        name: 'Llama 3.1 8B Instant',
        description: 'Fast and efficient for most tasks'
      },
      {
        id: 'llama-3.3-70b-versatile',
        name: 'Llama 3.3 70B Versatile',
        description: 'More capable, better for complex tasks'
      }
    ];
  }

  async sendMessage(messages: Message[], model: string = DEFAULT_MODEL): Promise<string> {
    if (!messages.length) {
      throw new Error('No messages provided');
    }

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model || DEFAULT_MODEL,
          messages: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          temperature: APP_CONFIG.TEMPERATURE,
          max_tokens: APP_CONFIG.MAX_TOKENS,
          stream: false
        }),
      });

      if (!response.ok) {
        await this.handleApiError(response);
      }

      const data: GroqResponse = await response.json();
      return data.choices[0]?.message?.content || UI_CONSTANTS.MESSAGES.NO_RESPONSE;
    } catch (error) {
      console.error('Error calling Groq API:', error);
      if (error instanceof Error && error.message.includes('API')) {
        throw error;
      }
      throw new Error(UI_CONSTANTS.MESSAGES.API_REQUEST_FAILED);
    }
  }
}