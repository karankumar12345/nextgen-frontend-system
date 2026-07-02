import { useEffect, useRef } from "react";
import { MicOff, VideoOff } from "lucide-react";

type VideoTileProps = {
  stream: MediaStream;
  name: string;
  isLocal?: boolean;
  muted?: boolean;
};

function VideoTile({ stream, name, isLocal, muted }: VideoTileProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const hasVideo = stream.getVideoTracks().some((t) => t.enabled);

  return (
    <div className="relative aspect-video min-w-[160px] flex-1 overflow-hidden rounded-lg bg-gray-800 border border-gray-700">
      {hasVideo ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={isLocal || muted}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-gray-500">
          <VideoOff size={32} />
        </div>
      )}
      <div className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
        {name} {isLocal && "(You)"}
      </div>
      {muted && (
        <div className="absolute top-2 right-2 rounded-full bg-red-600/80 p-1">
          <MicOff size={12} className="text-white" />
        </div>
      )}
    </div>
  );
}

type VideoGridProps = {
  localStream: MediaStream | null;
  remoteStreams: { socketId: string; userId: number; name: string; stream: MediaStream }[];
  localName: string;
  isMicMuted: boolean;
  visible: boolean;
};

export default function VideoGrid({
  localStream,
  remoteStreams,
  localName,
  isMicMuted,
  visible,
}: VideoGridProps) {
  if (!visible || (!localStream && remoteStreams.length === 0)) return null;

  return (
    <div className="flex gap-2 overflow-x-auto border-b border-gray-700 bg-gray-900/80 p-2">
      {localStream && (
        <VideoTile
          stream={localStream}
          name={localName}
          isLocal
          muted={isMicMuted}
        />
      )}
      {remoteStreams.map((r) => (
        <VideoTile key={r.socketId} stream={r.stream} name={r.name} />
      ))}
    </div>
  );
}
