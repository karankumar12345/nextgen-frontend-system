import { UserPlus, UserX } from "lucide-react";

type JoinRequest = {
  id: number;
  name: string;
  username: string;
  profile_pic?: string | null;
};

type JoinRequestPanelProps = {
  requests: JoinRequest[];
  onApprove: (userId: number) => void;
  onDeny: (userId: number) => void;
};

export default function JoinRequestPanel({
  requests,
  onApprove,
  onDeny,
}: JoinRequestPanelProps) {
  if (requests.length === 0) return null;

  return (
    <div className="border-b border-amber-500/30 bg-amber-950/40 px-4 py-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
        Join Requests ({requests.length})
      </p>
      <div className="space-y-2">
        {requests.map((request) => (
          <div
            key={request.id}
            className="flex items-center justify-between rounded-lg bg-gray-900/80 px-3 py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {request.name}
              </p>
              <p className="truncate text-xs text-gray-400">
                @{request.username} wants to enter this private room
              </p>
            </div>
            <div className="ml-3 flex shrink-0 gap-2">
              <button
                onClick={() => onApprove(request.id)}
                className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-500"
              >
                <UserPlus className="h-3.5 w-3.5" />
                Allow
              </button>
              <button
                onClick={() => onDeny(request.id)}
                className="inline-flex items-center gap-1 rounded-md bg-red-600/80 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-red-500"
              >
                <UserX className="h-3.5 w-3.5" />
                Deny
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
