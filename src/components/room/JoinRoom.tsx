import React, { useState } from "react";
import InputField from "../InputField";
import { CheckCircle2, Video, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useLazyGetByIdQuery } from "../../redux/services/room/roomApi";

type JoinRoomFormProps = {
  onClose?: () => void;
};

const JoinRoomForm = ({ onClose }: JoinRoomFormProps) => {
  const [roomid, setRoomId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [fetchRoom] = useLazyGetByIdQuery();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedId = roomid.trim();
    if (!trimmedId) {
      toast.error("Please enter a room ID");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await fetchRoom({ id: trimmedId }).unwrap();
      const room = result.data;

      if (room.is_private) {
        toast("This is a private room. The host must approve your entry.", {
          icon: "🔒",
        });
      }

      onClose?.();
      navigate(`/room/${room.room_id}`);
    } catch {
      toast.error("Room not found. Please check the room ID.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 flex items-center justify-center p-4 selection:bg-blue-500/30">
      <div className="w-full max-w-2xl backdrop-blur-xl border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/40 overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold dark:text-white text-black tracking-tight">
              Join Room
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-5">
              <InputField
                icon={<Video className="w-5 h-5 text-gray-400" />}
                name="roomid"
                type="text"
                placeholder="Room ID"
                value={roomid}
                onChange={(e) => setRoomId(e.target.value)}
              />

              <div className="flex items-center justify-center text-gray-500 dark:text-gray-400">
                <CheckCircle2 className="w-5 h-5" />
                <span className="ml-2">Enter the room ID shared by the host</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full relative group overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 flex items-center justify-center space-x-2"
              >
                <span>{isSubmitting ? "Checking room..." : "Join Room"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JoinRoomForm;
