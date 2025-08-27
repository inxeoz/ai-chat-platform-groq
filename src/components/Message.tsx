import { Message as MessageType } from "../types";
import { User, Sparkles, Clock, Copy } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const formatTime = (timestamp: Date) => {
    return new Date(timestamp).toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <div className={`flex items-start gap-4 group ${isUser ? 'flex-row-reverse' : 'flex-row'} w-full`}>
      {/* Avatar */}
      <div className="flex-shrink-0 relative">
        {isUser ? (
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg ring-2 ring-blue-500/20">
            <User className="w-4 h-4 text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg ring-2 ring-purple-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        )}
        {/* Online indicator */}
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900" />
      </div>
      
      {/* Message Content */}
      <div className={`flex flex-col max-w-[calc(100%-4rem)] sm:max-w-[80%] md:max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Message bubble */}
        <div className="relative group/message">
          <div
            className={`rounded-2xl px-6 py-4 shadow-lg backdrop-blur-sm border transition-all duration-200 hover:shadow-xl ${
              isUser
                ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-blue-400/20 rounded-br-md'
                : 'bg-white/10 text-gray-100 border-white/20 rounded-tl-md hover:bg-white/15'
            }`}
          >
            {/* Message text */}
            <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
              {message.content}
            </p>
            
            {/* Copy button - only for assistant messages */}
            {!isUser && (
              <Button
                onClick={handleCopy}
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 opacity-0 group-hover/message:opacity-100 transition-opacity duration-200 w-8 h-8 p-0 hover:bg-white/10"
              >
                <Copy className="w-3 h-3" />
              </Button>
            )}
          </div>
          
          {/* Copy success indicator */}
          {copied && (
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
              <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-md shadow-lg">
                Copied!
              </div>
            </div>
          )}
        </div>
        
        {/* Timestamp */}
        <div className={`flex items-center gap-2 mt-2 px-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          <Clock className="w-3 h-3 text-gray-500" />
          <span className="text-xs text-gray-500">
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
}