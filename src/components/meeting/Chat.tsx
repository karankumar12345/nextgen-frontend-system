import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import type { ChatMessage } from "../../types/meeting";
import ChatMessageItem from "./ChatMessage";

type ChatProps = {
  messages: ChatMessage[];
  typingUsers: string[];
  onSendMessage: (message: string) => void;
  onTyping: () => void;
  onStopTyping: () => void;
};

export default function Chat({
  messages,
  typingUsers,
  onSendMessage,
  onTyping,
  onStopTyping,
}: ChatProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    onStopTyping();
    setInput("");
  };

  const handleChange = (value: string) => {
    setInput(value);
    if (value.trim()) {
      onTyping();
    } else {
      onStopTyping();
    }
  };

  const typingText =
    typingUsers.length === 1
      ? `${typingUsers[0]} is typing...`
      : typingUsers.length === 2
        ? `${typingUsers[0]} and ${typingUsers[1]} are typing...`
        : typingUsers.length > 2
          ? "Several people are typing..."
          : "";

  return (
    <div className="flex h-full flex-col">
      <h3 className="mb-2 text-sm font-semibold text-gray-400 uppercase tracking-wide">
        Chat
      </h3>
      <div className="flex-1 overflow-y-auto rounded-lg bg-gray-900/50">
        {messages.length === 0 && (
          <p className="p-4 text-center text-sm text-gray-500">
            No messages yet. Say hello!
          </p>
        )}
        {messages.map((msg) => (
          <ChatMessageItem key={msg.id} message={msg} />
        ))}
        <div ref={bottomRef} />
      </div>
      {typingText && (
        <p className="mt-1 px-1 text-xs italic text-gray-500">{typingText}</p>
      )}
      <form onSubmit={handleSubmit} className="mt-2 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={onStopTyping}
          placeholder="Type a message..."
          className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
