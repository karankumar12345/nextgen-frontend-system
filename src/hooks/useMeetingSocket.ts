import { useEffect, useRef, useCallback, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { getSocket, disconnectSocket } from "../socket/socket";
import type {
  ChatMessage,
  Participant,
  WhiteboardAction,
  RemoteCursor,
} from "../types/meeting";
import { CURSOR_COLORS as COLORS } from "../types/meeting";

type UseMeetingSocketOptions = {
  roomId: string;
  onCodeChange?: (data: { code: string; language: string; userId: number }) => void;
  onMeetingEnd?: () => void;
  onWhiteboardDraw?: (action: WhiteboardAction) => void;
  onWhiteboardClear?: () => void;
  onWhiteboardState?: (actions: WhiteboardAction[]) => void;
};

export function useMeetingSocket({
  roomId,
  onCodeChange,
  onMeetingEnd,
  onWhiteboardDraw,
  onWhiteboardClear,
  onWhiteboardState,
}: UseMeetingSocketOptions) {
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typingUsers, setTypingUsers] = useState<Map<number, string>>(new Map());
  const [remoteCursors, setRemoteCursors] = useState<RemoteCursor[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  const onCodeChangeRef = useRef(onCodeChange);
  onCodeChangeRef.current = onCodeChange;
  const onMeetingEndRef = useRef(onMeetingEnd);
  onMeetingEndRef.current = onMeetingEnd;
  const onWhiteboardDrawRef = useRef(onWhiteboardDraw);
  onWhiteboardDrawRef.current = onWhiteboardDraw;
  const onWhiteboardClearRef = useRef(onWhiteboardClear);
  onWhiteboardClearRef.current = onWhiteboardClear;
  const onWhiteboardStateRef = useRef(onWhiteboardState);
  onWhiteboardStateRef.current = onWhiteboardState;

  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const leaveRoom = useCallback(() => {
    if (!token || !roomId) return;
    getSocket(token).emit("leave_room", { roomId });
  }, [token, roomId]);

  const sendMessage = useCallback(
    (message: string) => {
      if (!token || !roomId) return;
      getSocket(token).emit("send_message", { roomId, message });
      getSocket(token).emit("stop_typing", { roomId });
    },
    [token, roomId]
  );

  const emitCodeChange = useCallback(
    (code: string, language: string) => {
      if (!token || !roomId) return;
      getSocket(token).emit("code_change", { roomId, code, language });
    },
    [token, roomId]
  );

  const emitTyping = useCallback(() => {
    if (!token || !roomId) return;
    getSocket(token).emit("typing", { roomId });
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      getSocket(token).emit("stop_typing", { roomId });
    }, 2500);
  }, [token, roomId]);

  const emitStopTyping = useCallback(() => {
    if (!token || !roomId) return;
    getSocket(token).emit("stop_typing", { roomId });
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
  }, [token, roomId]);

  const emitCursorMove = useCallback(
    (line: number, column: number) => {
      if (!token || !roomId) return;
      getSocket(token).emit("cursor_move", { roomId, line, column });
    },
    [token, roomId]
  );

  const emitWhiteboardDraw = useCallback(
    (action: WhiteboardAction) => {
      if (!token || !roomId) return;
      getSocket(token).emit("whiteboard_draw", { roomId, action });
    },
    [token, roomId]
  );

  const emitWhiteboardClear = useCallback(() => {
    if (!token || !roomId) return;
    getSocket(token).emit("whiteboard_clear", { roomId });
  }, [token, roomId]);

  const emitRaiseHand = useCallback(() => {
    if (!token || !roomId) return;
    getSocket(token).emit("raise_hand", { roomId });
  }, [token, roomId]);

  const emitLowerHand = useCallback(() => {
    if (!token || !roomId) return;
    getSocket(token).emit("lower_hand", { roomId });
  }, [token, roomId]);

  const emitMediaState = useCallback(
    (state: { isMicMuted?: boolean; isCameraOff?: boolean; isSpeaking?: boolean }) => {
      if (!token || !roomId) return;
      getSocket(token).emit("media_state", { roomId, ...state });
    },
    [token, roomId]
  );

  useEffect(() => {
    if (!token || !roomId) return;

    const socket = getSocket(token);

    const handleConnect = () => {
      setIsConnected(true);
      socket.emit("join_room", { roomId });
    };

    const handleDisconnect = () => setIsConnected(false);

    const handleParticipantsList = (data: { participants: Participant[] }) => {
      setParticipants(data.participants);
    };

    const handleReceiveMessage = (data: { message: ChatMessage }) => {
      setMessages((prev) => [...prev, data.message]);
    };

    const handleCodeChange = (data: {
      code: string;
      language: string;
      userId: number;
    }) => {
      if (data.userId !== user?.id) {
        onCodeChangeRef.current?.(data);
      }
    };

    const handleTyping = (data: { userId: number; name: string }) => {
      if (data.userId === user?.id) return;
      setTypingUsers((prev) => new Map(prev).set(data.userId, data.name));
    };

    const handleStopTyping = (data: { userId: number }) => {
      setTypingUsers((prev) => {
        const next = new Map(prev);
        next.delete(data.userId);
        return next;
      });
    };

    const handleCursorMove = (data: {
      userId: number;
      name: string;
      line: number;
      column: number;
    }) => {
      if (data.userId === user?.id) return;
      const color = COLORS[data.userId % COLORS.length];
      setRemoteCursors((prev) => {
        const filtered = prev.filter((c) => c.userId !== data.userId);
        return [...filtered, { ...data, color }];
      });
    };

    const handleWhiteboardDraw = (data: { action: WhiteboardAction }) => {
      onWhiteboardDrawRef.current?.(data.action);
    };

    const handleWhiteboardClear = () => {
      onWhiteboardClearRef.current?.();
    };

    const handleWhiteboardState = (data: { actions: WhiteboardAction[] }) => {
      onWhiteboardStateRef.current?.(data.actions);
    };

    const handleMeetingEnd = () => onMeetingEndRef.current?.();
    const handleError = (data: { message: string }) =>
      console.error("Socket error:", data.message);

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("participants_list", handleParticipantsList);
    socket.on("receive_message", handleReceiveMessage);
    socket.on("code_change", handleCodeChange);
    socket.on("typing", handleTyping);
    socket.on("stop_typing", handleStopTyping);
    socket.on("cursor_move", handleCursorMove);
    socket.on("whiteboard_draw", handleWhiteboardDraw);
    socket.on("whiteboard_clear", handleWhiteboardClear);
    socket.on("whiteboard_state", handleWhiteboardState);
    socket.on("meeting_end", handleMeetingEnd);
    socket.on("error", handleError);

    if (socket.connected) handleConnect();

    return () => {
      socket.emit("leave_room", { roomId });
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("participants_list", handleParticipantsList);
      socket.off("receive_message", handleReceiveMessage);
      socket.off("code_change", handleCodeChange);
      socket.off("typing", handleTyping);
      socket.off("stop_typing", handleStopTyping);
      socket.off("cursor_move", handleCursorMove);
      socket.off("whiteboard_draw", handleWhiteboardDraw);
      socket.off("whiteboard_clear", handleWhiteboardClear);
      socket.off("whiteboard_state", handleWhiteboardState);
      socket.off("meeting_end", handleMeetingEnd);
      socket.off("error", handleError);
      disconnectSocket();
    };
  }, [token, roomId, user?.id]);

  const setInitialMessages = useCallback((msgs: ChatMessage[]) => {
    setMessages(msgs);
  }, []);

  const typingList = Array.from(typingUsers.values());

  const currentParticipant = participants.find((p) => p.id === user?.id);
  const isHandRaised = currentParticipant?.isHandRaised ?? false;

  return {
    participants,
    messages,
    typingList,
    remoteCursors,
    isConnected,
    isHandRaised,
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
    currentUserId: user?.id,
    socketId: participants.find((p) => p.id === user?.id)?.socketId,
  };
}
