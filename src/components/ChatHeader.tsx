import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Settings, Trash2, Key, Bot, Loader2, MessageSquare, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { GroqModel } from "../types";
import { UI_CONSTANTS } from "../constants/app";

interface ChatHeaderProps {
  messageCount: number;
  onClearChat: () => void;
  selectedModel: string;
  onModelChange: (model: string) => void;
  apiKey: string;
  onApiKeyChange: (apiKey: string) => void;
  availableModels: GroqModel[];
  modelsLoading: boolean;
}

export function ChatHeader({ 
  messageCount, 
  onClearChat, 
  selectedModel, 
  onModelChange, 
  apiKey, 
  onApiKeyChange,
  availableModels,
  modelsLoading
}: ChatHeaderProps) {
  const [open, setOpen] = useState(false);
  const [tempApiKey, setTempApiKey] = useState(apiKey);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen) {
      setTempApiKey(apiKey);
    }
  };

  const handleSaveSettings = () => {
    if (tempApiKey.trim()) {
      onApiKeyChange(tempApiKey.trim());
    }
    setOpen(false);
  };

  const currentModel = availableModels.find(model => model.id === selectedModel);
  
  return (
    <header className="w-full">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left Side - Logo/Title */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0 hidden sm:block">
              <h1 className="text-lg font-semibold text-white truncate">
                AI Chat Platform
              </h1>
              <p className="text-xs text-gray-400 truncate">
                {currentModel ? `Using ${currentModel.name}` : 'Powered by Groq'}
              </p>
            </div>
          </div>

          {/* Center - Message Count (hidden on mobile) */}
          {messageCount > 0 && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
              <MessageSquare className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm text-gray-300 font-medium">
                {messageCount} message{messageCount !== 1 ? 's' : ''}
              </span>
            </div>
          )}

          {/* Right Side - Settings */}
          <div className="flex items-center gap-2">
            <Dialog open={open} onOpenChange={handleOpenChange}>
              <DialogTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="w-10 h-10 rounded-xl hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-all duration-200"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader className="space-y-3">
                  <DialogTitle className="flex items-center gap-3 text-xl">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Settings className="w-4 h-4 text-white" />
                    </div>
                    Settings
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6 py-6">
                  {/* API Key Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Key className="w-4 h-4 text-blue-500" />
                      <Label htmlFor="apikey" className="text-base font-medium">
                        Groq API Key
                      </Label>
                    </div>
                    <Input
                      id="apikey"
                      type="password"
                      value={tempApiKey}
                      onChange={(e) => setTempApiKey(e.target.value)}
                      placeholder={UI_CONSTANTS.PLACEHOLDERS.API_KEY}
                      className="h-12 font-mono text-sm bg-muted/50 border-2 focus:border-blue-500 transition-colors"
                    />
                    <p className="text-xs text-muted-foreground bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                      <span className="font-medium">🔒 Privacy:</span> Your API key is stored locally and never sent to our servers.
                    </p>
                  </div>

                  <Separator className="my-6" />

                  {/* Model Selection */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bot className="w-4 h-4 text-green-500" />
                        <Label className="text-base font-medium">AI Model</Label>
                      </div>
                      {modelsLoading && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          Loading...
                        </div>
                      )}
                    </div>
                    
                    <Select value={selectedModel} onValueChange={onModelChange} disabled={modelsLoading}>
                      <SelectTrigger className="h-12 bg-muted/50 border-2 focus:border-green-500 transition-colors">
                        <SelectValue placeholder="Select a model" />
                      </SelectTrigger>
                      <SelectContent className="max-h-80">
                        {availableModels.map((model) => (
                          <SelectItem key={model.id} value={model.id} className="py-3">
                            <div className="flex flex-col gap-1 text-left">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{model.name}</span>
                                {model.owned_by && (
                                  <span className="text-xs px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
                                    {model.owned_by}
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-muted-foreground">{model.description}</span>
                              {model.context_window && (
                                <span className="text-xs text-muted-foreground/80">
                                  Context: {model.context_window.toLocaleString()} tokens
                                </span>
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                      <p className="text-xs text-blue-700 dark:text-blue-300">
                        <span className="font-medium">Current:</span> {currentModel?.name || selectedModel}
                        {currentModel?.owned_by && (
                          <span className="block mt-1">by {currentModel.owned_by}</span>
                        )}
                      </p>
                    </div>
                  </div>

                  {messageCount > 0 && (
                    <>
                      <Separator className="my-6" />
                      
                      {/* Chat Management Section */}
                      <div className="space-y-4">
                        <Label className="text-base font-medium flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-orange-500" />
                          Chat Management
                        </Label>
                        <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                          <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                            You have {messageCount} message{messageCount !== 1 ? 's' : ''} in this conversation.
                          </p>
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            onClick={() => {
                              onClearChat();
                              setOpen(false);
                            }}
                            className="w-full h-10 gap-2 bg-red-500 hover:bg-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                            Clear Conversation
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => setOpen(false)}
                    className="h-10 px-6"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSaveSettings}
                    className="h-10 px-6 bg-blue-500 hover:bg-blue-600"
                  >
                    Save Settings
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}