import { useEffect, useState } from "react";

type MeetingTimerProps = {
  startedAt: string | null;
  isEnded?: boolean;
};

function formatElapsed(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export default function MeetingTimer({ startedAt, isEnded }: MeetingTimerProps) {
  const [elapsed, setElapsed] = useState("00:00:00");

  useEffect(() => {
    if (!startedAt || isEnded) {
      setElapsed("00:00:00");
      return;
    }

    const start = new Date(startedAt).getTime();

    const tick = () => {
      setElapsed(formatElapsed(Date.now() - start));
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [startedAt, isEnded]);

  return (
    <div className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-1.5 font-mono text-lg text-green-400">
      <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
      {elapsed}
    </div>
  );
}
