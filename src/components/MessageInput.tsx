
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SendHorizontal } from "lucide-react";

type MessageInputProps = {
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
};

const MessageInput = ({ onSendMessage, isLoading = false }: MessageInputProps) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage("");
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="flex items-center gap-2 bg-white p-3 rounded-xl shadow-md"
    >
      <Input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message here..."
        className="flex-1 border-none focus-visible:ring-0 focus-visible:ring-offset-0"
        disabled={isLoading}
      />
      <Button 
        type="submit" 
        size="icon" 
        className="bg-chatbot-purple hover:bg-chatbot-purple/90"
        disabled={!message.trim() || isLoading}
      >
        <SendHorizontal className="h-4 w-4" />
      </Button>
    </form>
  );
};

export default MessageInput;
