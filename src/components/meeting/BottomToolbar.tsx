import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Hand,
  Code2,
  PenTool,
  Play,
} from "lucide-react";
import type { MainView } from "../../types/meeting";

type BottomToolbarProps = {
  mainView: MainView;
  onViewChange: (view: MainView) => void;
  isMicMuted: boolean;
  isCameraOff: boolean;
  isHandRaised: boolean;
  isRunning: boolean;
  onToggleMic: () => void;
  onToggleCamera: () => void;
  onToggleHand: () => void;
  onRunCode: () => void;
  mediaEnabled: boolean;
  onToggleMedia: () => void;
};

export default function BottomToolbar({
  mainView,
  onViewChange,
  isMicMuted,
  isCameraOff,
  isHandRaised,
  isRunning,
  onToggleMic,
  onToggleCamera,
  onToggleHand,
  onRunCode,
  mediaEnabled,
  onToggleMedia,
}: BottomToolbarProps) {
  const btnClass = (active?: boolean) =>
    `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
      active
        ? "bg-blue-600 text-white"
        : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  const mediaBtnClass = (off?: boolean) =>
    `flex items-center justify-center rounded-full p-3 transition-colors ${
      off
        ? "bg-red-600/20 text-red-400 hover:bg-red-600/30"
        : "bg-gray-800 text-white hover:bg-gray-700"
    }`;

  return (
    <div className="flex items-center justify-between border-t border-gray-700 bg-gray-900 px-4 py-2">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onViewChange("code")}
          className={btnClass(mainView === "code")}
        >
          <Code2 size={18} />
          Code
        </button>
        <button
          onClick={() => onViewChange("whiteboard")}
          className={btnClass(mainView === "whiteboard")}
        >
          <PenTool size={18} />
          Whiteboard
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMedia}
          className={`text-xs px-2 py-1 rounded ${mediaEnabled ? "text-green-400" : "text-gray-500"}`}
        >
          {mediaEnabled ? "Media On" : "Enable Media"}
        </button>
        <button
          onClick={onToggleMic}
          disabled={!mediaEnabled}
          className={mediaBtnClass(isMicMuted)}
          title={isMicMuted ? "Unmute" : "Mute"}
        >
          {isMicMuted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
        <button
          onClick={onToggleCamera}
          disabled={!mediaEnabled}
          className={mediaBtnClass(isCameraOff)}
          title={isCameraOff ? "Camera On" : "Camera Off"}
        >
          {isCameraOff ? <VideoOff size={20} /> : <Video size={20} />}
        </button>
        <button
          onClick={onToggleHand}
          className={`${mediaBtnClass()} ${isHandRaised ? "!bg-yellow-600/30 !text-yellow-400" : ""}`}
          title={isHandRaised ? "Lower Hand" : "Raise Hand"}
        >
          <Hand size={20} />
        </button>
      </div>

      <button
        onClick={onRunCode}
        disabled={isRunning || mainView !== "code"}
        className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50 transition-colors"
      >
        <Play size={18} />
        {isRunning ? "Running..." : "Run Code"}
      </button>
    </div>
  );
}
