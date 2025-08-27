import { Message as MessageType } from "../types";
import { Lock, Bot } from "lucide-react";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex items-start gap-3 px-6 py-4 ${isUser ? '' : 'justify-end'}`}>
      {isUser && (
        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
          <Lock className="w-3 h-3 text-blue-400" />
        </div>
      )}
      
      <div className={`max-w-[70%] min-w-0 ${isUser ? '' : 'order-first'}`}>
        <div
          className={`rounded-2xl px-4 py-3 min-w-0 overflow-hidden ${
            isUser
              ? 'bg-blue-500/10 text-blue-100 rounded-bl-md'
              : 'bg-muted/50 text-foreground rounded-br-md'
          }`}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed break-words overflow-wrap-anywhere">{message.content}</p>
        </div>
      </div>

      {!isUser && (
        <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
          <Bot className="w-3 h-3 text-muted-foreground" />
        </div>
      )}
    </div>
  );
}