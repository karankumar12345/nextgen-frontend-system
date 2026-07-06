import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import type { RootState } from "../../store";
import { useGetByIdQuery } from "../../redux/services/room/roomApi";
import {
  useGetMessagesQuery,
  useGetCodeSnapshotQuery,
  useSaveCodeSnapshotMutation,
  useStartSessionMutation,
  useEndSessionMutation,
  useGetSessionQuery,
  useExecuteCodeMutation,
} from "../../redux/services/meeting/meetingApi";
import { useMeetingSocket } from "../../hooks/useMeetingSocket";
import { useWebRTC } from "../../hooks/useWebRTC";
import { getSocket } from "../../socket/socket";
import Header from "../../components/meeting/Header";
import JoinRequestPanel from "../../components/meeting/JoinRequestPanel";
import CodeEditor from "../../components/meeting/CodeEditor";
import Whiteboard from "../../components/meeting/Whiteboard";
import Participants from "../../components/meeting/Participants";
import Chat from "../../components/meeting/Chat";
import VideoGrid from "../../components/meeting/VideoGrid";
import BottomToolbar from "../../components/meeting/BottomToolbar";
import OutputConsole from "../../components/meeting/OutputConsole";
import type {
  SupportedLanguage,
  MainView,
  WhiteboardAction,
  CodeExecutionResult,
} from "../../types/meeting";
import { DEFAULT_CODE } from "../../types/meeting";

type SidebarTab = "participants" | "chat";

export default function MeetingPage() {
  const { id: roomId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const token = useSelector((state: RootState) => state.auth.token);

  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<SupportedLanguage>("javascript");
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("participants");
  const [mainView, setMainView] = useState<MainView>("code");
  const [isEnded, setIsEnded] = useState(false);
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [whiteboardActions, setWhiteboardActions] = useState<WhiteboardAction[]>([]);
  const [mediaEnabled, setMediaEnabled] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(true);
  const [isCameraOff, setIsCameraOff] = useState(true);
  const [executionResult, setExecutionResult] = useState<CodeExecutionResult | null>(null);
  const [outputOpen, setOutputOpen] = useState(false);

  const isRemoteUpdate = useRef(false);
  const autoSaveTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const { data: roomData, isLoading: roomLoading, error: roomError } =
    useGetByIdQuery({ id: roomId || "" }, { skip: !roomId });

  const { data: messagesData } = useGetMessagesQuery(
    { roomId: roomId || "" },
    { skip: !roomId }
  );

  const { data: snapshotData } = useGetCodeSnapshotQuery(
    { roomId: roomId || "" },
    { skip: !roomId }
  );

  const { data: sessionData, refetch: refetchSession } = useGetSessionQuery(
    { roomId: roomId || "" },
    { skip: !roomId }
  );

  const [saveSnapshot] = useSaveCodeSnapshotMutation();
  const [startSession] = useStartSessionMutation();
  const [endSession] = useEndSessionMutation();
  const [executeCode, { isLoading: isRunning }] = useExecuteCodeMutation();

  const handleRemoteCodeChange = useCallback(
    (data: { code: string; language: string }) => {
      isRemoteUpdate.current = true;
      setCode(data.code);
      setLanguage(data.language as SupportedLanguage);
      setTimeout(() => {
        isRemoteUpdate.current = false;
      }, 100);
    },
    []
  );

  const handleMeetingEnd = useCallback(() => {
    setIsEnded(true);
    toast("Meeting has ended", { icon: "📞" });
    navigate("/dashboard");
  }, [navigate]);

  const handleRemoteWhiteboardDraw = useCallback((action: WhiteboardAction) => {
    setWhiteboardActions((prev) => [...prev, action]);
  }, []);

  const handleRemoteWhiteboardClear = useCallback(() => {
    setWhiteboardActions([]);
  }, []);

  const handleWhiteboardState = useCallback((actions: WhiteboardAction[]) => {
    setWhiteboardActions(actions);
  }, []);

  const room = roomData?.data;
  const isHost = room?.created_by === user?.id;

  const handleJoinDenied = useCallback(
    (message: string) => {
      toast.error(message);
      navigate("/dashboard");
    },
    [navigate]
  );

  const handleJoinApproved = useCallback(() => {
    toast.success("Host approved your request. Welcome!");
    refetchSession();
  }, [refetchSession]);

  const {
    participants,
    messages,
    typingList,
    remoteCursors,
    isHandRaised,
    joinStatus,
    joinRequests,
    approveJoin,
    denyJoin,
    leaveRoom,
    sendMessage,
    emitCodeChange,
    emitTyping,
    emitStopTyping,
    emitCursorMove,
    emitWhiteboardDraw,
    emitWhiteboardClear,
    emitRaiseHand,
    emitLowerHand,
    emitMediaState,
    setInitialMessages,
  } = useMeetingSocket({
    roomId: roomId || "",
    skip: roomLoading || !room,
    isHost,
    canJoin: room?.can_join !== false,
    onCodeChange: handleRemoteCodeChange,
    onMeetingEnd: handleMeetingEnd,
    onWhiteboardDraw: handleRemoteWhiteboardDraw,
    onWhiteboardClear: handleRemoteWhiteboardClear,
    onWhiteboardState: handleWhiteboardState,
    onJoinApproved: handleJoinApproved,
    onJoinDenied: handleJoinDenied,
  });

  const hasRoomAccess =
    !!room && (isHost || !room.is_private || joinStatus === "joined");

  const handleSpeakingChange = useCallback(
    (isSpeaking: boolean) => {
      emitMediaState({ isSpeaking });
    },
    [emitMediaState]
  );

  const { localStream, remoteStreams } = useWebRTC({
    roomId: roomId || "",
    participants,
    enabled: mediaEnabled,
    audioEnabled: !isMicMuted,
    videoEnabled: !isCameraOff,
    onSpeakingChange: handleSpeakingChange,
  });

  useEffect(() => {
    if (messagesData?.data) {
      setInitialMessages(messagesData.data);
    }
  }, [messagesData, setInitialMessages]);

  useEffect(() => {
    if (snapshotData?.data) {
      setCode(snapshotData.data.code);
      setLanguage(snapshotData.data.language as SupportedLanguage);
    } else {
      setCode(DEFAULT_CODE.javascript);
    }
  }, [snapshotData]);

  useEffect(() => {
    if (sessionData?.data) {
      setStartedAt(sessionData.data.started_at);
      if (sessionData.data.whiteboard_data) {
        setWhiteboardActions(sessionData.data.whiteboard_data);
      }
      if (sessionData.data.end_at) {
        setIsEnded(true);
      }
    }
  }, [sessionData]);

  useEffect(() => {
    if (!roomId || !room || isEnded || !hasRoomAccess) return;

    const initSession = async () => {
      try {
        const result = await startSession({ room_id: roomId }).unwrap();
        setStartedAt(result.data.started_at);
      } catch {
        refetchSession();
      }
    };

    initSession();
  }, [roomId, room, isEnded, hasRoomAccess, startSession, refetchSession]);

  const handleSave = useCallback(async () => {
    if (!roomId) return;
    try {
      await saveSnapshot({ room_id: roomId, code, language }).unwrap();
      toast.success("Code saved", { id: "code-save" });
    } catch {
      toast.error("Failed to save code");
    }
  }, [roomId, code, language, saveSnapshot]);

  useEffect(() => {
    autoSaveTimer.current = setInterval(() => {
      if (roomId && code) {
        saveSnapshot({ room_id: roomId, code, language });
      }
    }, 10000);

    return () => {
      if (autoSaveTimer.current) clearInterval(autoSaveTimer.current);
    };
  }, [roomId, code, language, saveSnapshot]);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    if (!isRemoteUpdate.current) {
      emitCodeChange(newCode, language);
    }
  };

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setLanguage(lang);
    emitCodeChange(code, lang);
  };

  const handleLocalWhiteboardDraw = (action: WhiteboardAction) => {
    setWhiteboardActions((prev) => [...prev, action]);
    emitWhiteboardDraw(action);
  };

  const handleLocalWhiteboardClear = () => {
    setWhiteboardActions([]);
    emitWhiteboardClear();
  };

  const handleToggleMic = () => {
    const next = !isMicMuted;
    setIsMicMuted(next);
    emitMediaState({ isMicMuted: next });
  };

  const handleToggleCamera = () => {
    const next = !isCameraOff;
    setIsCameraOff(next);
    emitMediaState({ isCameraOff: next });
  };

  const handleToggleHand = () => {
    if (isHandRaised) {
      emitLowerHand();
    } else {
      emitRaiseHand();
    }
  };

  const handleToggleMedia = () => {
    if (!mediaEnabled) {
      setMediaEnabled(true);
      setIsMicMuted(false);
      setIsCameraOff(false);
      emitMediaState({ isMicMuted: false, isCameraOff: false });
    } else {
      setMediaEnabled(false);
      setIsMicMuted(true);
      setIsCameraOff(true);
      emitMediaState({ isMicMuted: true, isCameraOff: true });
    }
  };

  const handleRunCode = async () => {
    try {
      setOutputOpen(true);
      const result = await executeCode({
        source_code: code,
        language,
      }).unwrap();
      setExecutionResult(result.data);
    } catch {
      toast.error("Code execution failed");
      setExecutionResult({
        stdout: "",
        stderr: "Execution failed. Check Judge0 API connection.",
        compile_output: "",
        status: "Error",
        time: null,
        memory: null,
        success: false,
      });
    }
  };

  const handleLeave = () => {
    leaveRoom();
    navigate("/dashboard");
  };

  const handleEndMeeting = async () => {
    if (!roomId || !isHost) return;
    try {
      await endSession({
        room_id: roomId,
        final_code: code,
        participants,
        whiteboard_data: whiteboardActions,
      }).unwrap();
      if (token) {
        getSocket(token).emit("meeting_end", { roomId });
      }
      setIsEnded(true);
      leaveRoom();
      toast.success("Meeting ended");
      navigate("/dashboard");
    } catch {
      toast.error("Failed to end meeting");
    }
  };

  if (roomLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-950 text-white">
        Loading room...
      </div>
    );
  }

  if (roomError || !room) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-gray-950 text-white">
        <p>Room not found or you don&apos;t have access.</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (room.is_private && !isHost && joinStatus !== "joined") {
    return (
      <div className="flex h-screen flex-col bg-gray-950 text-white">
        <header className="border-b border-gray-800 px-6 py-4">
          <h1 className="text-lg font-semibold">{room.room_name}</h1>
          <p className="text-sm text-gray-400">Private room · ID: {room.room_id}</p>
        </header>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
          <div>
            <p className="text-lg font-medium">Waiting for host approval</p>
            <p className="mt-1 max-w-md text-sm text-gray-400">
              This is a private room. The host must allow you to enter before you
              can join the meeting.
            </p>
          </div>
          <button
            onClick={() => {
              leaveRoom();
              navigate("/dashboard");
            }}
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-900"
          >
            Cancel and go back
          </button>
        </div>
      </div>
    );
  }

  const meetingRoom = {
    ...room,
    createdAt: room.created_at,
  };

  return (
    <div className="flex h-screen flex-col bg-gray-950 text-white">
      <Header
        room={meetingRoom}
        startedAt={startedAt}
        isHost={isHost}
        isEnded={isEnded}
        onLeave={handleLeave}
        onEndMeeting={handleEndMeeting}
      />

      {isHost && (
        <JoinRequestPanel
          requests={joinRequests}
          onApprove={approveJoin}
          onDeny={denyJoin}
        />
      )}

      <VideoGrid
        localStream={localStream}
        remoteStreams={remoteStreams}
        localName={user?.full_name || user?.username || "You"}
        isMicMuted={isMicMuted}
        visible={mediaEnabled}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex flex-1 overflow-hidden">
          <div className="flex flex-1 flex-col p-4">
            <div className="flex-1 overflow-hidden">
              {mainView === "code" ? (
                <CodeEditor
                  code={code}
                  language={language}
                  onChange={handleCodeChange}
                  onLanguageChange={handleLanguageChange}
                  onSave={handleSave}
                  onCursorMove={emitCursorMove}
                  remoteCursors={remoteCursors}
                  readOnly={isEnded}
                />
              ) : (
                <Whiteboard
                  actions={whiteboardActions}
                  userId={Number(user?.id)}
                  onDraw={handleLocalWhiteboardDraw}
                  onClear={handleLocalWhiteboardClear}
                  readOnly={isEnded}
                />
              )}
            </div>
            <OutputConsole
              result={executionResult}
              isOpen={outputOpen && mainView === "code"}
              onClose={() => setOutputOpen(false)}
            />
          </div>

          <aside className="flex w-80 flex-col border-l border-gray-700 bg-gray-900">
            <div className="flex border-b border-gray-700">
              <button
                onClick={() => setSidebarTab("participants")}
                className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                  sidebarTab === "participants"
                    ? "border-b-2 border-blue-500 text-blue-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Participants
              </button>
              <button
                onClick={() => setSidebarTab("chat")}
                className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                  sidebarTab === "chat"
                    ? "border-b-2 border-blue-500 text-blue-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Chat
              </button>
            </div>

            <div className="flex-1 overflow-hidden p-3">
              {sidebarTab === "participants" ? (
                <Participants participants={participants} />
              ) : (
                <Chat
                  messages={messages}
                  typingUsers={typingList}
                  onSendMessage={sendMessage}
                  onTyping={emitTyping}
                  onStopTyping={emitStopTyping}
                />
              )}
            </div>
          </aside>
        </div>

        <BottomToolbar
          mainView={mainView}
          onViewChange={setMainView}
          isMicMuted={isMicMuted}
          isCameraOff={isCameraOff}
          isHandRaised={isHandRaised}
          isRunning={isRunning}
          onToggleMic={handleToggleMic}
          onToggleCamera={handleToggleCamera}
          onToggleHand={handleToggleHand}
          onRunCode={handleRunCode}
          mediaEnabled={mediaEnabled}
          onToggleMedia={handleToggleMedia}
        />
      </div>
    </div>
  );
}
