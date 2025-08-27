import { useState, KeyboardEvent, useCallback, useRef } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { ImagePlus, Send, Loader2, Paperclip, Mic, Smile } from "lucide-react";
import { UI_CONSTANTS } from "../constants/app";

interface ChatInputProps {
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  selectedModel: string;
  onModelChange: (model: string) => void;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(async () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !isLoading) {
      setMessage("");
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
      await onSendMessage(trimmedMessage);
    }
  }, [message, isLoading, onSendMessage]);

  const handleKeyPress = useCallback((e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = Math.min(textarea.scrollHeight, 120); // Max height of ~6 lines
      textarea.style.height = `${newHeight}px`;
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    adjustTextareaHeight();
  };

  const canSend = message.trim().length > 0 && !isLoading;

  return (
    <div className="w-full">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="max-w-4xl mx-auto">
          {/* Input Container */}
          <div 
            className={`relative bg-white/10 backdrop-blur-sm border-2 rounded-3xl transition-all duration-200 shadow-lg hover:shadow-xl ${
              isFocused 
                ? 'border-blue-400/50 bg-white/15' 
                : 'border-white/20 hover:border-white/30'
            }`}
          >
            {/* Main input area */}
            <div className="flex items-end gap-3 p-4">
              {/* Attachment button */}
              <div className="flex-shrink-0 flex items-end pb-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-9 h-9 rounded-xl hover:bg-white/10 text-gray-400 hover:text-gray-300 transition-colors"
                  disabled={isLoading}
                  type="button"
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
              </div>

              {/* Text input */}
              <div className="flex-1 min-w-0">
                <Textarea
                  ref={textareaRef}
                  value={message}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder={UI_CONSTANTS.PLACEHOLDERS.INPUT}
                  disabled={isLoading}
                  className="min-h-[2.5rem] max-h-[7.5rem] resize-none bg-transparent border-0 text-base text-white placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 leading-relaxed"
                  style={{ height: '2.5rem' }}
                />
              </div>

              {/* Action buttons */}
              <div className="flex-shrink-0 flex items-end gap-2 pb-2">
                {/* Voice button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-9 h-9 rounded-xl hover:bg-white/10 text-gray-400 hover:text-gray-300 transition-colors"
                  disabled={isLoading}
                  type="button"
                >
                  <Mic className="w-4 h-4" />
                </Button>

                {/* Emoji button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-9 h-9 rounded-xl hover:bg-white/10 text-gray-400 hover:text-gray-300 transition-colors"
                  disabled={isLoading}
                  type="button"
                >
                  <Smile className="w-4 h-4" />
                </Button>
                
                {/* Send button */}
                <Button
                  onClick={handleSend}
                  disabled={!canSend}
                  size="icon"
                  className={`w-10 h-10 rounded-xl transition-all duration-200 ${
                    canSend
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                      : 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Character count and shortcuts */}
            <div className="flex items-center justify-between px-4 pb-3 text-xs text-gray-500">
              <div className="flex items-center gap-4">
                <span>Press Enter to send, Shift+Enter for new line</span>
              </div>
              <div className="flex items-center gap-2">
                {message.length > 0 && (
                  <span className={message.length > 1000 ? 'text-red-400' : 'text-gray-500'}>
                    {message.length}/2000
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Mobile optimization notice */}
          <div className="mt-3 text-center">
            <p className="text-xs text-gray-500">
              Powered by Groq AI • Secure & Private
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}