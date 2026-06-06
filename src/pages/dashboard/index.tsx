import React from 'react';
import { 
  Video, 
  Users, 
  CheckCircle2, 
  Layers, 
  PlusCircle, 
  LogIn, 
  Zap, 
  ArrowUpRight,
  Clock
} from 'lucide-react';
import CreateRoomForm from '../../components/room/CreateRoom';
import Modal from '../../components/model';
import JoinRoomForm from '../../components/room/JoinRoom';
import InstantMeeting from '../../components/room/InstantMeeting';
import socket from '../../socket/socket';

// --- Mock Data ---
export const dashboardStats = [
  {
    id: 1,
    title: "Total Rooms",
    value: 24,
    icon: "rooms",
    change: "+12%",
  },
  {
    id: 2,
    title: "Active Meetings",
    value: 8,
    icon: "meeting",
    change: "+5%",
  },
  {
    id: 3,
    title: "Completed Sessions",
    value: 156,
    icon: "sessions",
    change: "+18%",
  },
  {
    id: 4,
    title: "Total Participants",
    value: 342,
    icon: "users",
    change: "+22%",
  },
];

export const recentActivities = [
  {
    id: 1,
    user: "Karan Kumar",
    action: 'created room "Frontend Interview"',
    time: "2 mins ago",
  },
  {
    id: 2,
    user: "Rahul Sharma",
    action: 'joined room "System Design"',
    time: "5 mins ago",
  },
  {
    id: 3,
    user: "Aman Verma",
    action: 'ended meeting "Daily Standup"',
    time: "10 mins ago",
  },
  {
    id: 4,
    user: "Priya Singh",
    action: 'started meeting "React Study Group"',
    time: "15 mins ago",
  },
  {
    id: 5,
    user: "Rohit Kumar",
    action: 'joined room "DSA Mock Interview"',
    time: "20 mins ago",
  },
];

export const recentRooms = [
  {
    id: 1,
    name: "Frontend Interview",
    participants: 4,
    status: "Active",
    createdAt: "Today",
  },
  {
    id: 2,
    name: "React Study Group",
    participants: 8,
    status: "Active",
    createdAt: "Today",
  },
  {
    id: 3,
    name: "Daily Standup",
    participants: 6,
    status: "Completed",
    createdAt: "Yesterday",
  },
  {
    id: 4,
    name: "System Design Mock",
    participants: 3,
    status: "Active",
    createdAt: "Yesterday",
  },
  {
    id: 5,
    name: "DSA Practice Room",
    participants: 5,
    status: "Completed",
    createdAt: "2 days ago",
  },
];

export const quickActions = [
  {
    id: 1,
    title: "Create Room",
    description: "Start a new collaboration room",
    icon: "create",
    color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-400"
  },
  {
    id: 2,
    title: "Join Room",
    description: "Join using Room ID",
    icon: "join",
    color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400"
  },
  {
    id: 3,
    title: "Start Instant Meeting",
    description: "Create a meeting instantly",
    icon: "instant",
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400"
  },
];

// --- Helper Icon Mappers ---
const getStatIcon = (iconName: string) => {
  switch (iconName) {
    case 'rooms': return <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    case 'meeting': return <Video className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    case 'sessions': return <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
    case 'users': return <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    default: return <Layers className="w-5 h-5" />;
  }
};

const getActionIcon = (iconName: string) => {
  switch (iconName) {
    case 'create': return <PlusCircle className="w-5 h-5" />;
    case 'join': return <LogIn className="w-5 h-5" />;
    case 'instant': return <Zap className="w-5 h-5" />;
    default: return <PlusCircle className="w-5 h-5" />;
  }
};

// --- Component ---
const Dashboard = () => {

    const [createRoomModal, setCreateRoomModal] = React.useState(false);
    const [joinRoomModal, setJoinRoomModal] = React.useState(false);
    const [instantMeetingModal, setInstantMeetingModal] = React.useState(false);

    const handleQuickAction = (action: any) => {
      if (action.icon === 'create') {
        setCreateRoomModal(true);
      } else if (action.icon === 'join') {
        setJoinRoomModal(true);
      } else if (action.icon === 'instant') {
        setInstantMeetingModal(true);
      }
    };
      React.useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);
  return (
    <div className="p-6 space-y-8  mx-auto dark:bg-gray-900 min-h-screen transition-colors duration-200">
      
      {/* Header Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Workspace Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Here is a summary of your workspace activities and live modules.</p>
        </div>
      </div>

      {/* 1. Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {dashboardStats.map((stat) => (
          <div 
            key={stat.id} 
            className="group dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100 hover:shadow-md hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-1 tracking-tight">{stat.value}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                    {stat.change}
                  </span>
                  <span className="text-[11px] text-gray-400 dark:text-gray-500">vs last week</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl group-hover:scale-105 transition-transform duration-200">
                {getStatIcon(stat.icon)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Main Content Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Rooms Component (Takes 2 columns on large screens) */}
        <div className="lg:col-span-2 dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Rooms</h3>
            <button className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">View all</button>
          </div>
          <div className="overflow-x-auto -mx-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b dark:border-gray-800 border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 pb-3">Room Name</th>
                  <th className="px-6 pb-3">Participants</th>
                  <th className="px-6 pb-3">Created</th>
                  <th className="px-6 pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-800/50 divide-gray-100 text-sm">
                {recentRooms.map((room) => (
                  <tr key={room.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors">
                    <td className="px-6 py-3.5 font-medium text-gray-800 dark:text-gray-200">{room.name}</td>
                    <td className="px-6 py-3.5 text-gray-500 dark:text-gray-400">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300">
                        {room.participants} Active
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-gray-400 dark:text-gray-500 text-xs">{room.createdAt}</td>
                    <td className="px-6 py-3.5 text-right">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        room.status === "Active" 
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400" 
                          : "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${room.status === "Active" ? "bg-emerald-500" : "bg-gray-400"}`}></span>
                        {room.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((action) => (
              <button 
                key={action.id} 
                onClick={() => handleQuickAction(action)}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800/60 bg-white dark:bg-gray-950 hover:bg-gray-50 dark:hover:bg-gray-900/40 text-left transition-all duration-150 group"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2.5 rounded-lg ${action.color}`}>
                    {getActionIcon(action.icon)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{action.title}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{action.description}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bottom Timeline Section */}
      <div className="grid grid-cols-1 gap-6">
        <div className="dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Log & Activities</h3>
            <span className="flex items-center text-xs text-gray-400 dark:text-gray-500">
              <Clock className="w-3.5 h-3.5 mr-1" /> Updated continuously
            </span>
          </div>
          <div className="relative pl-4 border-l-2 border-gray-100 dark:border-gray-800 space-y-6 ml-2">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="relative group">
                {/* Timeline Dot indicator */}
                <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-500 border-4 border-white dark:border-gray-950 group-hover:scale-125 transition-transform" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <div>
                    <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{activity.user}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 ml-1.5">{activity.action}</span>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


<Modal
  isOpen={createRoomModal}
  onClose={() => setCreateRoomModal(false)}
  title="Create New Room"
>
  <CreateRoomForm />
</Modal>
<Modal
  isOpen={joinRoomModal}
  onClose={() => setJoinRoomModal(false)}
  title="Join Room"
>
  <JoinRoomForm />
</Modal>
<Modal
  isOpen={instantMeetingModal}
  onClose={() => setInstantMeetingModal(false)}
  title="Instant Meeting"
>
  <InstantMeeting />
</Modal>
    </div>
  );
};

export default Dashboard;