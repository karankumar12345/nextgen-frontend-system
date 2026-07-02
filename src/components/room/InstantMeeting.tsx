import React, { useState } from "react";
import InputField from "../InputField";
import { CheckCircle2, Users, Video, ArrowRight } from "lucide-react";
import StatusInput from "../StatusInput";
import { useCreateRoomMutation } from "../../redux/services/room/roomApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { selectRoomTypesOptions } from "./helper";
import SelectField from "../SelectField";

interface Props {
  onClose: () => void;
}
const InstantMeeting = ({ onClose }: Props) => {
  const [room_name, setRoomName] = useState("");
  const [description, setDescription] = useState("");
  const [is_private, setIsPrivate] = useState(false);
  const [room_type, setRoomType] = useState<string>("");

  const [createRoom, { isLoading }] = useCreateRoomMutation();
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const roomData = {
      room_name,
      description,
      is_private,
      room_type,
    };

    try {
      const result = await createRoom(roomData).unwrap();

      toast.success("Room created successfully!");
      onClose?.();
      navigate(`/room/${result.data.room_id}`);
    } catch (error) {
      console.error(error);
      toast.error("Error creating room");
    }
  };

  return (
    <div className=" bg-white dark:bg-gray-900  flex items-center justify-center p-4 selection:bg-blue-500/30">
      <div className="w-full max-w-2xl  backdrop-blur-xl border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/40 overflow-hidden">
        <div className="p-8 md:p-10">

          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold dark:text-white text-black tracking-tight  from-white via-gray-200 to-gray-400 bg-clip-text ">
              Create New Room
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              Setup your workspace pipeline and manage direct connection protocols
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Grid Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField
                icon={<Video className="w-5 h-5 text-gray-400" />}
                name="room_name"
                type="text"
                placeholder="Room Name"
                value={room_name}
                onChange={(e) => setRoomName(e.target.value)}
              />
              <InputField
                icon={<Users className="w-5 h-5 text-gray-400" />}
                name="description"
                type="text"
                placeholder="Short Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <SelectField
                label="Room Type"
                options={selectRoomTypesOptions}
                value={room_type}
                onChange={setRoomType}
                placeholder="Select Room Type"
              />
            </div>

            {/* Status Control Full Width Row */}
            <div className="w-full">
              <StatusInput
                label="Privacy Configuration"
                placeholder="Only invited operators can establish this connection"
                isActive={is_private}
                onStatusChange={setIsPrivate}

              />
            </div>

            {/* Submission Button Section */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative group overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 flex items-center justify-center space-x-2"
              >
                <span>Instant Meeting</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default InstantMeeting;