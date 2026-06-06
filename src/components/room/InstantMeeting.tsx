import React, { useState } from "react";
import InputField from "../InputField";
import { CheckCircle2, Users, Video, ArrowRight } from "lucide-react";
import StatusInput from "../StatusInput";

import { selectRoomTypesOptions } from "./helper";
import SelectField from "../SelectField";

const InstantMeeting = () => {
  const [roomName, setRoomName] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
const [roomType, setRoomType] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const roomData = {
      roomName,
      description,
      isPrivate,
      roomType,
    };

    console.log(roomData);
    // API call yaha kar sakte ho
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
                name="roomName"
                type="text"
                placeholder="Room Name"
                value={roomName}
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
                value={roomType}
                onChange={setRoomType}
                placeholder="Select Room Type"
              />
            </div>

            {/* Status Control Full Width Row */}
            <div className="w-full">
              <StatusInput
                label="Privacy Configuration"
                placeholder="Only invited operators can establish this connection"
                isActive={isPrivate}
                onStatusChange={setIsPrivate}

              />
            </div>

            {/* Submission Button Section */}
            <div className="pt-2">
              <button
                type="submit"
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