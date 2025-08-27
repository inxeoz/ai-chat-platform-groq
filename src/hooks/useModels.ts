import { useState, useEffect, useCallback } from 'react';
import { GroqModel } from '../types';
import { GroqService } from '../services/groq';
import { toast } from 'sonner';
import { APP_CONFIG, UI_CONSTANTS } from '../constants/app';

interface UseModelsProps {
  groqService: GroqService;
  initialModel?: string;
}

export const useModels = ({ groqService, initialModel = APP_CONFIG.DEFAULT_MODEL }: UseModelsProps) => {
  const [availableModels, setAvailableModels] = useState<GroqModel[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>(initialModel);
  const [modelsLoading, setModelsLoading] = useState(true);

  const fetchModels = useCallback(async () => {
    try {
      setModelsLoading(true);
      const models = await groqService.fetchAvailableModels();
      setAvailableModels(models);
      
      // If current selected model is not in the new list, reset to default
      if (!models.find(m => m.id === selectedModel)) {
        const defaultModel = models.find(m => m.id === APP_CONFIG.DEFAULT_MODEL) || models[0];
        if (defaultModel) {
          setSelectedModel(defaultModel.id);
        }
      }
    } catch (error) {
      console.error('Failed to fetch models:', error);
      toast.error(UI_CONSTANTS.MESSAGES.FAILED_TO_LOAD_MODELS);
    } finally {
      setModelsLoading(false);
    }
  }, [groqService, selectedModel]);

  const changeModel = useCallback((modelId: string) => {
    setSelectedModel(modelId);
    const modelName = availableModels.find(m => m.id === modelId)?.name || modelId;
    toast.success(UI_CONSTANTS.MESSAGES.MODEL_SWITCHED(modelName));
  }, [availableModels]);

  useEffect(() => {
    fetchModels();
  }, [fetchModels]);

  return {
    availableModels,
    selectedModel,
    modelsLoading,
    changeModel,
    refetchModels: fetchModels,
  };
};