import { Crown, Mic, Hand } from "lucide-react";
import type { Participant } from "../../types/meeting";

type ParticipantsProps = {
  participants: Participant[];
};

function Avatar({ participant }: { participant: Participant }) {
  const initials = participant.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  if (participant.profile_pic) {
    return (
      <img
        src={participant.profile_pic}
        alt={participant.name}
        className="h-8 w-8 rounded-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
      {initials}
    </div>
  );
}

export default function Participants({ participants }: ParticipantsProps) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="mb-2 text-sm font-semibold text-gray-400 uppercase tracking-wide">
        Participants ({participants.length})
      </h3>
      <div className="flex flex-col gap-2 overflow-y-auto">
        {participants.length === 0 && (
          <p className="text-sm text-gray-500">No participants yet</p>
        )}
        {participants.map((p) => (
          <div
            key={p.socketId || p.id}
            className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-800"
          >
            <div className="relative">
              <Avatar participant={p} />
              <span
                className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-gray-900 ${
                  p.isOnline ? "bg-green-500" : "bg-gray-500"
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="truncate text-sm font-medium text-white">
                  {p.name}
                </span>
                {p.isHost && (
                  <span className="flex items-center gap-0.5 rounded bg-yellow-500/20 px-1.5 py-0.5 text-xs text-yellow-400">
                    <Crown size={10} />
                    Host
                  </span>
                )}
                {p.isHandRaised && (
                  <span className="flex items-center gap-0.5 rounded bg-yellow-600/20 px-1.5 py-0.5 text-xs text-yellow-300">
                    <Hand size={10} />
                    Raised
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {p.isSpeaking && (
                  <span className="flex items-center gap-1 text-xs text-green-400">
                    <Mic size={10} />
                    Speaking
                  </span>
                )}
                {p.isMicMuted === false && (
                  <span className="text-xs text-gray-500">Mic on</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
