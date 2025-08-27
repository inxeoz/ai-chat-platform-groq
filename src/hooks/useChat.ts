import { useState, useCallback } from 'react';
import { Message } from '../types';
import { GroqService } from '../services/groq';
import { toast } from 'sonner';
import { UI_CONSTANTS } from '../constants/app';

interface UseChatProps {
  apiKey: string;
  selectedModel: string;
  groqService: GroqService;
}

export const useChat = ({ apiKey, selectedModel, groqService }: UseChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateId = useCallback(() => Math.random().toString(36).substr(2, 9), []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await groqService.sendMessage([...messages, userMessage], selectedModel);
      
      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : UI_CONSTANTS.MESSAGES.FAILED_TO_SEND;
      toast.error(errorMessage);
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  }, [messages, selectedModel, groqService, isLoading, generateId]);

  const clearChat = useCallback(() => {
    setMessages([]);
    toast.success(UI_CONSTANTS.MESSAGES.CHAT_CLEARED);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
    clearChat,
  };
};