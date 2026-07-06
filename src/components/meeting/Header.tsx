import { LogOut, PhoneOff } from "lucide-react";
import type { RoomDetails } from "../../types/meeting";
import MeetingTimer from "./MeetingTimer";
import InviteButton from "./InviteButton";

type HeaderProps = {
  room: RoomDetails;
  startedAt: string | null;
  isHost: boolean;
  isEnded: boolean;
  onLeave: () => void;
  onEndMeeting: () => void;
};

export default function Header({
  room,
  startedAt,
  isHost,
  isEnded,
  onLeave,
  onEndMeeting,
}: HeaderProps) {
  const createdAt = new Date(room.createdAt || room.created_at).toLocaleString();

  return (
    <header className="flex items-center justify-between border-b border-gray-700 bg-gray-900 px-4 py-3">
      <div className="flex flex-col gap-0.5 min-w-0">
        <h1 className="truncate text-lg font-semibold text-white">
          {room.room_name}
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-gray-400">
          <span>ID: {room.room_id}</span>
          <span className="capitalize">Type: {room.room_type}</span>
          <span>By: {room.creator?.name ?? "Unknown"}</span>
          <span>Created: {createdAt}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <MeetingTimer startedAt={startedAt} isEnded={isEnded} />
        <InviteButton roomId={room.room_id} />
        <button
          onClick={onLeave}
          className="flex items-center gap-1.5 rounded-lg border border-gray-600 px-3 py-1.5 text-sm text-gray-300 hover:bg-gray-800 transition-colors"
        >
          <LogOut size={16} />
          Leave
        </button>
        {isHost && !isEnded && (
          <button
            onClick={onEndMeeting}
            className="flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700 transition-colors"
          >
            <PhoneOff size={16} />
            End Meeting
          </button>
        )}
      </div>
    </header>
  );
}
