import type { ChatMessage } from "../../types/meeting";

type ChatMessageItemProps = {
  message: ChatMessage;
};

export default function ChatMessageItem({ message }: ChatMessageItemProps) {
  const senderName =
    message.sender_user?.full_name ||
    message.sender_user?.username ||
    "Unknown";

  const time = new Date(message.created_at).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="border-b border-gray-800 px-3 py-3">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <span className="text-sm font-semibold text-blue-400">{senderName}</span>
        <span className="text-xs text-gray-500">{time}</span>
      </div>
      <p className="text-sm text-gray-200 break-words">{message.message}</p>
    </div>
  );
}
