import { useMemo, useEffect } from "react";
import { ChatHeader } from "./components/ChatHeader";
import { ChatMessages } from "./components/ChatMessages";
import { ChatInput } from "./components/ChatInput";
import { GroqService } from "./services/groq";
import { useApiKey } from "./hooks/useApiKey";
import { useModels } from "./hooks/useModels";
import { useChat } from "./hooks/useChat";

export default function App() {
  const { apiKey, updateApiKey } = useApiKey();
  
  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark', 'bg-slate-900', 'text-white');
  }, []);
  
  const groqService = useMemo(() => {
    if (!apiKey) return null;
    try {
      return new GroqService(apiKey);
    } catch (error) {
      console.error('Failed to initialize Groq service:', error);
      return null;
    }
  }, [apiKey]);

  const {
    availableModels,
    selectedModel,
    modelsLoading,
    changeModel,
    refetchModels
  } = useModels({ 
    groqService: groqService!, 
    initialModel: undefined 
  });

  const {
    messages,
    isLoading,
    sendMessage,
    clearChat
  } = useChat({
    apiKey,
    selectedModel,
    groqService: groqService!
  });

  const handleApiKeyChange = (newApiKey: string) => {
    updateApiKey(newApiKey);
    if (newApiKey.trim()) {
      setTimeout(() => refetchModels(), 100);
    }
  };

  if (!groqService) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-foreground flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl">🔑</span>
              </div>
              <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                API Key Required
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Please configure your Groq API key to start chatting with AI models.
              </p>
            </div>
            <ChatHeader 
              messageCount={0}
              onClearChat={() => {}}
              selectedModel=""
              onModelChange={() => {}}
              apiKey={apiKey}
              onApiKeyChange={handleApiKeyChange}
              availableModels={[]}
              modelsLoading={false}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-foreground">
      {/* Header Section - Fixed at top */}
      <div className="flex-shrink-0 border-b border-white/10 bg-white/5 backdrop-blur-sm sticky top-0 z-50">
        <ChatHeader 
          messageCount={messages.length} 
          onClearChat={clearChat}
          selectedModel={selectedModel}
          onModelChange={changeModel}
          apiKey={apiKey}
          onApiKeyChange={handleApiKeyChange}
          availableModels={availableModels}
          modelsLoading={modelsLoading}
        />
      </div>
      
      {/* Messages Section - Scrollable */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <ChatMessages 
          messages={messages} 
          isLoading={isLoading} 
        />
      </div>
      
      {/* Input Section - Fixed at bottom */}
      <div className="flex-shrink-0 border-t border-white/10 bg-white/5 backdrop-blur-sm sticky bottom-0 z-50">
        <ChatInput 
          onSendMessage={sendMessage} 
          isLoading={isLoading}
          selectedModel={selectedModel}
          onModelChange={changeModel}
        />
      </div>
    </div>
  );
}