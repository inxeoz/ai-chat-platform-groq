import { useMemo } from "react";
import { ChatHeader } from "./components/ChatHeader";
import { ChatMessages } from "./components/ChatMessages";
import { ChatInput } from "./components/ChatInput";
import { GroqService } from "./services/groq";
import { useApiKey } from "./hooks/useApiKey";
import { useModels } from "./hooks/useModels";
import { useChat } from "./hooks/useChat";

export default function App() {
  const { apiKey, updateApiKey } = useApiKey();
  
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
      <div className="h-screen flex items-center justify-center bg-background text-foreground dark">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-12 h-12 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-lg">🔑</span>
          </div>
          <h2 className="text-xl mb-3">API Key Required</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Please configure your Groq API key to start chatting.
          </p>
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
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground dark">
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
      <ChatMessages 
        messages={messages} 
        isLoading={isLoading} 
      />
      <ChatInput 
        onSendMessage={sendMessage} 
        isLoading={isLoading}
        selectedModel={selectedModel}
        onModelChange={changeModel}
      />
    </div>
  );
}