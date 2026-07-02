import { useEffect, useRef, useCallback, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { getSocket } from "../socket/socket";
import type { Participant } from "../types/meeting";

const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

type RemoteStream = {
  socketId: string;
  userId: number;
  name: string;
  stream: MediaStream;
};

type UseWebRTCOptions = {
  roomId: string;
  participants: Participant[];
  enabled: boolean;
  audioEnabled: boolean;
  videoEnabled: boolean;
  onSpeakingChange?: (isSpeaking: boolean) => void;
};

export function useWebRTC({
  roomId,
  participants,
  enabled,
  audioEnabled,
  videoEnabled,
  onSpeakingChange,
}: UseWebRTCOptions) {
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStreams, setRemoteStreams] = useState<RemoteStream[]>([]);
  const [error, setError] = useState<string | null>(null);

  const peersRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const localStreamRef = useRef<MediaStream | null>(null);
  const makingOfferRef = useRef<Set<string>>(new Set());
  const onSpeakingRef = useRef(onSpeakingChange);
  onSpeakingRef.current = onSpeakingChange;

  const mySocketId = participants.find((p) => p.id === user?.id)?.socketId;

  const addRemoteStream = useCallback(
    (socketId: string, userId: number, name: string, stream: MediaStream) => {
      setRemoteStreams((prev) => {
        const existing = prev.filter((r) => r.socketId !== socketId);
        return [...existing, { socketId, userId, name, stream }];
      });
    },
    []
  );

  const removeRemoteStream = useCallback((socketId: string) => {
    setRemoteStreams((prev) => prev.filter((r) => r.socketId !== socketId));
  }, []);

  const createPeerConnection = useCallback(
    (targetSocketId: string, targetUserId: number, targetName: string) => {
      if (peersRef.current.has(targetSocketId)) {
        return peersRef.current.get(targetSocketId)!;
      }

      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });

      pc.onicecandidate = (event) => {
        if (event.candidate && token) {
          getSocket(token).emit("ice_candidate", {
            targetSocketId,
            candidate: event.candidate,
          });
        }
      };

      pc.ontrack = (event) => {
        const stream = event.streams[0];
        if (stream) {
          addRemoteStream(targetSocketId, targetUserId, targetName, stream);
        }
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === "disconnected" || pc.connectionState === "failed") {
          removeRemoteStream(targetSocketId);
          peersRef.current.delete(targetSocketId);
        }
      };

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => {
          pc.addTrack(track, localStreamRef.current!);
        });
      }

      peersRef.current.set(targetSocketId, pc);
      return pc;
    },
    [token, addRemoteStream, removeRemoteStream]
  );

  const createOffer = useCallback(
    async (targetSocketId: string, targetUserId: number, targetName: string) => {
      if (!token || makingOfferRef.current.has(targetSocketId)) return;
      makingOfferRef.current.add(targetSocketId);

      try {
        const pc = createPeerConnection(targetSocketId, targetUserId, targetName);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        getSocket(token).emit("webrtc_offer", {
          roomId,
          targetSocketId,
          offer,
        });
      } catch (err) {
        console.error("createOffer error:", err);
      } finally {
        makingOfferRef.current.delete(targetSocketId);
      }
    },
    [token, roomId, createPeerConnection]
  );

  useEffect(() => {
    if (!token || !enabled || !mySocketId) return;

    const socket = getSocket(token);

    const handleOffer = async (data: {
      fromSocketId: string;
      fromUserId: number;
      fromName: string;
      offer: RTCSessionDescriptionInit;
    }) => {
      try {
        const pc = createPeerConnection(
          data.fromSocketId,
          data.fromUserId,
          data.fromName
        );
        await pc.setRemoteDescription(new RTCSessionDescription(data.offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit("webrtc_answer", {
          targetSocketId: data.fromSocketId,
          answer,
        });
      } catch (err) {
        console.error("handleOffer error:", err);
      }
    };

    const handleAnswer = async (data: {
      fromSocketId: string;
      answer: RTCSessionDescriptionInit;
    }) => {
      const pc = peersRef.current.get(data.fromSocketId);
      if (pc && !pc.currentRemoteDescription) {
        await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
      }
    };

    const handleIceCandidate = async (data: {
      fromSocketId: string;
      candidate: RTCIceCandidateInit;
    }) => {
      const pc = peersRef.current.get(data.fromSocketId);
      if (pc && data.candidate) {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
        } catch (err) {
          console.error("ICE candidate error:", err);
        }
      }
    };

    socket.on("webrtc_offer", handleOffer);
    socket.on("webrtc_answer", handleAnswer);
    socket.on("ice_candidate", handleIceCandidate);

    return () => {
      socket.off("webrtc_offer", handleOffer);
      socket.off("webrtc_answer", handleAnswer);
      socket.off("ice_candidate", handleIceCandidate);
    };
  }, [token, enabled, mySocketId, createPeerConnection]);

  useEffect(() => {
    if (!enabled || !mySocketId || !localStreamRef.current) return;

    participants.forEach((p) => {
      if (p.socketId && p.socketId !== mySocketId && !peersRef.current.has(p.socketId)) {
        createOffer(p.socketId, p.id, p.name);
      }
    });
  }, [participants, enabled, mySocketId, createOffer]);

  useEffect(() => {
    if (!enabled) {
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
      setLocalStream(null);
      peersRef.current.forEach((pc) => pc.close());
      peersRef.current.clear();
      setRemoteStreams([]);
      return;
    }

    const startMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: audioEnabled,
          video: videoEnabled,
        });
        localStreamRef.current = stream;
        setLocalStream(stream);
        setError(null);

        peersRef.current.forEach((pc) => {
          stream.getTracks().forEach((track) => {
            const sender = pc.getSenders().find((s) => s.track?.kind === track.kind);
            if (sender) {
              sender.replaceTrack(track);
            } else {
              pc.addTrack(track, stream);
            }
          });
        });
      } catch (err) {
        setError("Could not access camera/microphone");
        console.error(err);
      }
    };

    startMedia();

    return () => {
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [enabled, audioEnabled, videoEnabled]);

  useEffect(() => {
    localStreamRef.current?.getAudioTracks().forEach((t) => {
      t.enabled = audioEnabled;
    });
  }, [audioEnabled, localStream]);

  useEffect(() => {
    localStreamRef.current?.getVideoTracks().forEach((t) => {
      t.enabled = videoEnabled;
    });
  }, [videoEnabled, localStream]);

  useEffect(() => {
    if (!localStream || !audioEnabled) return;

    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(localStream);
    source.connect(analyser);
    analyser.fftSize = 512;

    const data = new Uint8Array(analyser.frequencyBinCount);
    let speaking = false;

    const interval = setInterval(() => {
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      const isSpeaking = avg > 20;
      if (isSpeaking !== speaking) {
        speaking = isSpeaking;
        onSpeakingRef.current?.(isSpeaking);
      }
    }, 200);

    return () => {
      clearInterval(interval);
      audioContext.close();
    };
  }, [localStream, audioEnabled]);

  const toggleAudio = useCallback(() => {
    localStreamRef.current?.getAudioTracks().forEach((t) => {
      t.enabled = !t.enabled;
    });
  }, []);

  const toggleVideo = useCallback(() => {
    localStreamRef.current?.getVideoTracks().forEach((t) => {
      t.enabled = !t.enabled;
    });
  }, []);

  return {
    localStream,
    remoteStreams,
    error,
    toggleAudio,
    toggleVideo,
  };
}
