import { useEffect, useRef } from "react";
import { Message as MessageComponent } from "./Message";
import { Message as MessageType } from "../types";
import { ScrollArea } from "./ui/scroll-area";
import { Loader2 } from "lucide-react";
import { UI_CONSTANTS } from "../constants/app";

interface ChatMessagesProps {
  messages: MessageType[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <ScrollArea className="flex-1 w-full">
      <div className="max-w-4xl mx-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md mx-auto px-6">
              <div className="w-12 h-12 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-lg">🤖</span>
              </div>
              <h2 className="text-xl mb-3">{UI_CONSTANTS.MESSAGES.EMPTY_CHAT_TITLE}</h2>
              <p className="text-muted-foreground text-sm">
                {UI_CONSTANTS.MESSAGES.EMPTY_CHAT_DESCRIPTION}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((message) => (
              <MessageComponent key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 px-6 py-4 justify-end">
                <div className="max-w-[70%] order-first">
                  <div className="rounded-2xl rounded-br-md px-4 py-3 bg-muted/50">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{UI_CONSTANTS.MESSAGES.THINKING}</span>
                    </div>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs">🤖</span>
                </div>
              </div>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  );
}