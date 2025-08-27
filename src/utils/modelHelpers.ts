import { ModelDisplayInfo } from '../types';

export const generateModelDisplayInfo = (id: string, owned_by: string): ModelDisplayInfo => {
  const cleanId = id.replace(/^(meta-llama\/|openai\/|qwen\/|moonshotai\/|playai-)/, '');
  
  const specialCases: Record<string, ModelDisplayInfo> = {
    'llama-3.1-8b-instant': { name: 'Llama 3.1 8B Instant', description: 'Fast and efficient for most tasks' },
    'llama-3.3-70b-versatile': { name: 'Llama 3.3 70B Versatile', description: 'More capable, better for complex tasks' },
    'llama3-8b-8192': { name: 'Llama 3 8B', description: 'Fast and efficient model' },
    'llama3-70b-8192': { name: 'Llama 3 70B', description: 'More capable model for complex tasks' },
    'gemma2-9b-it': { name: 'Gemma 2 9B', description: 'Google\'s instruction-tuned model' },
    'deepseek-r1-distill-llama-70b': { name: 'DeepSeek R1 Distill 70B', description: 'Advanced reasoning model' },
    'compound-beta': { name: 'Compound Beta', description: 'Groq\'s experimental model' },
    'compound-beta-mini': { name: 'Compound Beta Mini', description: 'Groq\'s compact experimental model' },
    'whisper-large-v3-turbo': { name: 'Whisper Large V3 Turbo', description: 'Fast speech recognition' },
    'whisper-large-v3': { name: 'Whisper Large V3', description: 'High-quality speech recognition' },
    'distil-whisper-large-v3-en': { name: 'Distil Whisper Large V3 EN', description: 'Efficient English speech recognition' },
    'openai/gpt-oss-20b': { name: 'GPT OSS 20B', description: 'Open source GPT model (20B)' },
    'gpt-oss-20b': { name: 'GPT OSS 20B', description: 'Open source GPT model (20B)' },
    'openai/gpt-oss-120b': { name: 'GPT OSS 120B', description: 'Open source GPT model (120B)' },
    'gpt-oss-120b': { name: 'GPT OSS 120B', description: 'Open source GPT model (120B)' },
    'moonshotai/kimi-k2-instruct': { name: 'Kimi K2 Instruct', description: 'Moonshot AI\'s instruction model' },
    'kimi-k2-instruct': { name: 'Kimi K2 Instruct', description: 'Moonshot AI\'s instruction model' },
    'qwen/qwen3-32b': { name: 'Qwen 3 32B', description: 'Alibaba\'s large language model' },
    'qwen3-32b': { name: 'Qwen 3 32B', description: 'Alibaba\'s large language model' },
    'allam-2-7b': { name: 'Allam 2 7B', description: 'SDAIA\'s Arabic-focused model' },
    'meta-llama/llama-4-maverick-17b-128e-instruct': { name: 'Llama 4 Maverick 17B', description: 'Latest experimental Llama model' },
    'meta-llama/llama-4-scout-17b-16e-instruct': { name: 'Llama 4 Scout 17B', description: 'Efficient Llama 4 variant' },
    'playai-tts': { name: 'PlayAI TTS', description: 'Text-to-speech model' },
    'playai-tts-arabic': { name: 'PlayAI TTS Arabic', description: 'Arabic text-to-speech model' },
  };
  
  if (specialCases[id]) {
    return specialCases[id];
  }
  
  let name = cleanId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  if (owned_by && owned_by !== 'system') {
    name = `${owned_by} ${name}`;
  }
  
  let description = 'AI language model';
  if (id.includes('whisper')) {
    description = 'Speech recognition model';
  } else if (id.includes('guard')) {
    description = 'Content safety model';
  } else if (id.includes('tts')) {
    description = 'Text-to-speech model';
  } else if (id.includes('70b') || id.includes('120b')) {
    description = 'Large model for complex tasks';
  } else if (id.includes('8b') || id.includes('7b') || id.includes('9b')) {
    description = 'Efficient model for general tasks';
  } else if (id.includes('32b')) {
    description = 'Medium-large model with balanced performance';
  }
  
  return { name, description };
};