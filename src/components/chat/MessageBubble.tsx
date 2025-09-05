import { Message } from "./ChatContainer";
import { Bot, User, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import aiAvatar from "@/assets/ai-avatar.png";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isBot = message.sender === "bot";

  return (
    <div
      className={cn(
        "flex items-start space-x-3 animate-message-in",
        !isBot && "flex-row-reverse space-x-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          isBot ? "bg-gradient-primary shadow-chat" : "bg-accent"
        )}
      >
        {isBot ? (
          <img 
            src={aiAvatar} 
            alt="AI Assistant" 
            className="w-6 h-6 rounded-full"
          />
        ) : (
          <User className="w-4 h-4 text-accent-foreground" />
        )}
      </div>

      {/* Message bubble */}
      <div
        className={cn(
          "max-w-[75%] rounded-xl px-4 py-3 shadow-message",
          isBot
            ? "bg-chat-bot-bg text-chat-bot-text rounded-bl-sm"
            : "bg-chat-user-bg text-chat-user-text rounded-br-sm"
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
        
        {message.document_link && (
          <a
            href={message.document_link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-1 mt-2 text-xs px-2 py-1 rounded-md transition-colors hover:opacity-80",
              isBot 
                ? "bg-white/10 text-chat-bot-text border border-white/20" 
                : "bg-primary/10 text-primary border border-primary/20"
            )}
          >
            <ExternalLink className="w-3 h-3" />
            View Document
          </a>
        )}
        
        <div
          className={cn(
            "mt-2 text-xs opacity-70",
            isBot ? "text-chat-bot-text" : "text-chat-user-text"
          )}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
};