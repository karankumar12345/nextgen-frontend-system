import { Copy, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

type InviteButtonProps = {
  roomId: string;
};

export default function InviteButton({ roomId }: InviteButtonProps) {
  const [copied, setCopied] = useState(false);
  const inviteLink = `${window.location.origin}/room/${roomId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      toast.success("Invite link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700 transition-colors"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      Copy Invite Link
    </button>
  );
}
