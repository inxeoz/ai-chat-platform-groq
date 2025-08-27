import { useEffect, useRef } from "react";
import { Message as MessageComponent } from "./Message";
import { Message as MessageType } from "../types";
import { ScrollArea } from "./ui/scroll-area";
import { Loader2, Sparkles, MessageSquare, ArrowDown } from "lucide-react";
import { UI_CONSTANTS } from "../constants/app";
import { Button } from "./ui/button";
import { useState } from "react";

interface ChatMessagesProps {
  messages: MessageType[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScroll = (event: Event) => {
    const target = event.target as HTMLDivElement;
    if (target) {
      const { scrollTop, scrollHeight, clientHeight } = target;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 150;
      setShowScrollButton(!isNearBottom && messages.length > 2);
    }
  };

  useEffect(() => {
    const scrollArea = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
    if (scrollArea) {
      scrollArea.addEventListener('scroll', handleScroll, { passive: true });
      return () => scrollArea.removeEventListener('scroll', handleScroll);
    }
  }, [messages.length]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      scrollToBottom();
    }, 100);
    return () => clearTimeout(timeoutId);
  }, [messages.length, isLoading]);


  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="text-center max-w-lg mx-auto space-y-6">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            </div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              {UI_CONSTANTS.MESSAGES.EMPTY_CHAT_TITLE}
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
              {UI_CONSTANTS.MESSAGES.EMPTY_CHAT_DESCRIPTION}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:bg-white/10 transition-colors">
              <div className="text-sm font-medium text-white mb-1">💡 Ask anything</div>
              <div className="text-xs text-gray-400">Get help with questions, ideas, or problems</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:bg-white/10 transition-colors">
              <div className="text-sm font-medium text-white mb-1">✍️ Create content</div>
              <div className="text-xs text-gray-400">Write stories, code, or creative content</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:bg-white/10 transition-colors">
              <div className="text-sm font-medium text-white mb-1">🧠 Solve problems</div>
              <div className="text-xs text-gray-400">Get step-by-step solutions and analysis</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:bg-white/10 transition-colors">
              <div className="text-sm font-medium text-white mb-1">📚 Learn topics</div>
              <div className="text-xs text-gray-400">Explore new subjects and concepts</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col relative">
      <ScrollArea className="h-full custom-scrollbar" ref={scrollAreaRef}>
        <div className="min-h-full flex flex-col">
          <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
            {/* Messages Container */}
            <div className="max-w-4xl mx-auto space-y-6">
              {messages.map((message, index) => (
                <div key={message.id} className="relative animate-fade-in">
                  {/* Date separator */}
                  {index === 0 || 
                    new Date(messages[index - 1].timestamp).toDateString() !== new Date(message.timestamp).toDateString() && (
                    <div className="flex items-center justify-center my-8">
                      <div className="bg-white/5 border border-white/10 rounded-full px-4 py-2">
                        <span className="text-xs text-gray-400 font-medium">
                          {new Date(message.timestamp).toLocaleDateString(undefined, {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <MessageComponent message={message} />
                </div>
              ))}
              
              {/* Loading indicator */}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="flex items-start gap-4 max-w-[80%] sm:max-w-[70%]">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-md px-6 py-4 shadow-lg backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
                        <span className="text-sm text-gray-300">
                          {UI_CONSTANTS.MESSAGES.THINKING}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Scroll anchor with proper spacing */}
              <div ref={messagesEndRef} className="h-6" />
            </div>
          </div>
        </div>
      </ScrollArea>

      {/* Scroll to bottom button */}
      {showScrollButton && (
        <div className="absolute bottom-6 right-6 z-20">
          <Button
            onClick={scrollToBottom}
            size="icon"
            className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border border-white/20 backdrop-blur-sm transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-110"
            variant="ghost"
          >
            <ArrowDown className="w-5 h-5 text-white" />
          </Button>
        </div>
      )}
    </div>
  );
}