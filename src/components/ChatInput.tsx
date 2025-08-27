import { useState, KeyboardEvent, useCallback } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ImagePlus, Send, Loader2 } from "lucide-react";
import { UI_CONSTANTS } from "../constants/app";

interface ChatInputProps {
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  selectedModel: string;
  onModelChange: (model: string) => void;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = useCallback(async () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !isLoading) {
      setMessage("");
      await onSendMessage(trimmedMessage);
    }
  }, [message, isLoading, onSendMessage]);

  const handleKeyPress = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 rounded-full hover:bg-muted/50"
              disabled={isLoading}
            >
              <ImagePlus className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>
          
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={UI_CONSTANTS.PLACEHOLDERS.INPUT}
            className="pl-14 pr-14 py-6 rounded-full bg-muted/30 border border-white text-base placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-ring/30"
            disabled={isLoading}
          />
          
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <Button
              onClick={handleSend}
              disabled={!message.trim() || isLoading}
              size="icon"
              className="w-8 h-8 rounded-full"
              variant={message.trim() && !isLoading ? "default" : "ghost"}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}