import React, { useState } from "react";
import InputField from "../InputField";
import { CheckCircle2, Users, Video, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const JoinRoomForm = () => {
const [roomid, setRoomId] = useState("");
const navigate = useNavigate();
const [inviteLink, setInviteLink] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

       navigate(`/room/${roomid}`);

    console.log({ roomid, inviteLink, isPrivate });
    // API call yaha kar sakte ho
  };

  return (
    <div className=" bg-white dark:bg-gray-900  flex items-center justify-center p-4 selection:bg-blue-500/30">
      <div className="w-full max-w-2xl  backdrop-blur-xl border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/40 overflow-hidden">
        <div className="p-8 md:p-10">
          
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold dark:text-white text-black tracking-tight  from-white via-gray-200 to-gray-400 bg-clip-text ">
              Join  Room
            </h1>
          
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Grid Row */}
            <div className="grid grid-cols-1  gap-5">
              <InputField
                icon={<Video className="w-5 h-5 text-gray-400" />}
                name="roomid"
                type="text"
                placeholder="Room ID"
                value={roomid}
                onChange={(e) => setRoomId(e.target.value)}
              />
             
          {/* or condition Text */}
                <div className="flex items-center justify-center text-gray-500 dark:text-gray-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="ml-2">Or</span>
                </div>
{/* <InputField
                icon={<Users className="w-5 h-5 text-gray-400" />}
                name="invite_link"
                type="text"
                placeholder="Invite Link"
                value={inviteLink}
                onChange={(e) => setInviteLink(e.target.value)}  
                required={false}              
              /> */}
            </div>

      

            {/* Submission Button Section */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full relative group overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 flex items-center justify-center space-x-2"
              >
                <span>Join Room</span>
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