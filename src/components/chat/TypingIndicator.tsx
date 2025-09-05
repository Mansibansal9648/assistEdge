import { Bot } from "lucide-react";
import aiAvatar from "@/assets/ai-avatar.png";

export const TypingIndicator = () => {
  return (
    <div className="flex items-start space-x-3 animate-message-in">
      {/* Bot Avatar */}
      <div className="flex-shrink-0 w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center shadow-chat">
        <img 
          src={aiAvatar} 
          alt="AI Assistant" 
          className="w-6 h-6 rounded-full"
        />
      </div>

      {/* Typing Bubble */}
      <div className="bg-chat-bot-bg text-chat-bot-text rounded-xl rounded-bl-sm px-4 py-3 shadow-message">
        <div className="flex items-center space-x-1">
          <span className="text-sm text-muted-foreground mr-2">AI is typing</span>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-typing-dots"></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-typing-dots" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-typing-dots" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};