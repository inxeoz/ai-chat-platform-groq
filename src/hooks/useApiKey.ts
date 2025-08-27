import { useState, useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import { APP_CONFIG, UI_CONSTANTS } from '../constants/app';

const getStoredApiKey = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(APP_CONFIG.STORAGE_KEYS.API_KEY) || '';
};

const setStoredApiKey = (apiKey: string): void => {
  if (typeof window === 'undefined') return;
  if (apiKey) {
    localStorage.setItem(APP_CONFIG.STORAGE_KEYS.API_KEY, apiKey);
  } else {
    localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.API_KEY);
  }
};

export const useApiKey = () => {
  const [apiKey, setApiKey] = useState<string>('');

  useEffect(() => {
    setApiKey(getStoredApiKey());
  }, []);

  const updateApiKey = useCallback((newApiKey: string) => {
    const trimmedKey = newApiKey.trim();
    setApiKey(trimmedKey);
    setStoredApiKey(trimmedKey);
    if (trimmedKey) {
      toast.success(UI_CONSTANTS.MESSAGES.API_KEY_UPDATED);
    }
  }, []);

  return {
    apiKey,
    updateApiKey,
    hasApiKey: Boolean(apiKey),
  };
};