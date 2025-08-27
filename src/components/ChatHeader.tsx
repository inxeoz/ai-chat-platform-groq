import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Settings, Trash2, Key, Bot, Loader2 } from "lucide-react";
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
      // Reset temp API key to current value when opening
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
    <div className="border-b border-border/20 bg-background">
      <div className="px-4 py-4">
        <div className="flex items-center justify-end">
          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Settings className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Settings
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                {/* API Key Section */}
                <div className="space-y-3">
                  <Label htmlFor="apikey" className="flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    Groq API Key
                  </Label>
                  <Input
                    id="apikey"
                    type="password"
                    value={tempApiKey}
                    onChange={(e) => setTempApiKey(e.target.value)}
                    placeholder={UI_CONSTANTS.PLACEHOLDERS.API_KEY}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Your API key is stored locally and never sent to our servers.
                  </p>
                </div>

                <Separator />

                {/* Model Selection */}
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Bot className="w-4 h-4" />
                    AI Model
                    {modelsLoading && <Loader2 className="w-3 h-3 animate-spin ml-1" />}
                  </Label>
                  <Select value={selectedModel} onValueChange={onModelChange} disabled={modelsLoading}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableModels.map((model) => (
                        <SelectItem key={model.id} value={model.id}>
                          <div className="flex flex-col">
                            <span className="font-medium">{model.name}</span>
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
                  <p className="text-xs text-muted-foreground">
                    {modelsLoading ? 'Loading models...' : `Currently using: ${currentModel?.name || selectedModel}`}
                    {currentModel?.owned_by && (
                      <span className="block">by {currentModel.owned_by}</span>
                    )}
                  </p>
                </div>

                {messageCount > 0 && (
                  <>
                    <Separator />
                    
                    {/* Clear Chat Section */}
                    <div className="space-y-3">
                      <Label>Chat Management</Label>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => {
                          onClearChat();
                          setOpen(false);
                        }}
                        className="w-full gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Clear Chat ({messageCount} messages)
                      </Button>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveSettings}>
                  Save Settings
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}