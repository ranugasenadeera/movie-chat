
import { cn } from "@/lib/utils";

type ChatMessageProps = {
  message: string;
  isUser: boolean;
  timestamp: string;
};

const ChatMessage = ({ message, isUser, timestamp }: ChatMessageProps) => {
  return (
    <div className={cn(
      "flex mb-4",
      isUser ? "justify-end" : "justify-start",
      "animate-fade-in"
    )}>
      <div className={cn(
        "max-w-[75%] px-4 py-2 shadow-sm",
        isUser ? "chat-bubble-user" : "chat-bubble-bot"
      )}>
        <div className="flex flex-col">
          <p className="break-words">{message}</p>
          <span className={cn(
            "text-xs mt-1",
            isUser ? "text-gray-600" : "text-gray-300",
            "self-end"
          )}>
            {timestamp}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
