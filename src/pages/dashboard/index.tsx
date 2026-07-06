import React from "react";
import {
  Video,
  Users,
  CheckCircle2,
  Layers,
  PlusCircle,
  LogIn,
  Zap,
  ArrowUpRight,
  Clock,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import CreateRoomForm from "../../components/room/CreateRoom";
import Modal from "../../components/model";
import JoinRoomForm from "../../components/room/JoinRoom";
import InstantMeeting from "../../components/room/InstantMeeting";
import { useGetDashboardQuery } from "../../redux/services/room/roomApi";

const quickActions = [
  {
    id: 1,
    title: "Create Room",
    description: "Start a new collaboration room",
    icon: "create",
    color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-400",
  },
  {
    id: 2,
    title: "Join Room",
    description: "Join using Room ID",
    icon: "join",
    color: "text-purple-600 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400",
  },
  {
    id: 3,
    title: "Start Instant Meeting",
    description: "Create a meeting instantly",
    icon: "instant",
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400",
  },
];

const getStatIcon = (iconName: string) => {
  switch (iconName) {
    case "rooms":
      return <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    case "meeting":
      return <Video className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    case "sessions":
      return <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
    case "users":
      return <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    default:
      return <Layers className="w-5 h-5" />;
  }
};

const getActionIcon = (iconName: string) => {
  switch (iconName) {
    case "create":
      return <PlusCircle className="w-5 h-5" />;
    case "join":
      return <LogIn className="w-5 h-5" />;
    case "instant":
      return <Zap className="w-5 h-5" />;
    default:
      return <PlusCircle className="w-5 h-5" />;
  }
};

function formatRelativeTime(dateString: string) {
  const date = new Date(dateString);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins === 1 ? "" : "s"} ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;

  return date.toLocaleDateString();
}

function formatCreatedAt(dateString: string) {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return formatRelativeTime(dateString);
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetDashboardQuery();

  const [createRoomModal, setCreateRoomModal] = React.useState(false);
  const [joinRoomModal, setJoinRoomModal] = React.useState(false);
  const [instantMeetingModal, setInstantMeetingModal] = React.useState(false);

  const dashboard = data?.data;

  const dashboardStats = dashboard
    ? [
        {
          id: 1,
          title: "Total Rooms",
          value: dashboard.stats.totalRooms,
          icon: "rooms",
        },
        {
          id: 2,
          title: "Active Meetings",
          value: dashboard.stats.activeMeetings,
          icon: "meeting",
        },
        {
          id: 3,
          title: "Completed Sessions",
          value: dashboard.stats.completedSessions,
          icon: "sessions",
        },
        {
          id: 4,
          title: "Total Participants",
          value: dashboard.stats.totalParticipants,
          icon: "users",
        },
      ]
    : [];

  const handleQuickAction = (action: { icon: string }) => {
    if (action.icon === "create") {
      setCreateRoomModal(true);
    } else if (action.icon === "join") {
      setJoinRoomModal(true);
    } else if (action.icon === "instant") {
      setInstantMeetingModal(true);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          <p className="text-sm text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (isError || !dashboard) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
        <p className="text-sm text-gray-400">Failed to load dashboard data.</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 mx-auto dark:bg-gray-900 min-h-screen transition-colors duration-200">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Workspace Dashboard
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Here is a summary of your workspace activities and live modules.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {dashboardStats.map((stat) => (
          <div
            key={stat.id}
            className="group dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100 hover:shadow-md hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-1 tracking-tight">
                  {stat.value}
                </p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl group-hover:scale-105 transition-transform duration-200">
                {getStatIcon(stat.icon)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Recent Rooms
            </h3>
          </div>
          <div className="overflow-x-auto -mx-6">
            {dashboard.recentRooms.length === 0 ? (
              <p className="px-6 text-sm text-gray-400">No rooms yet. Create one to get started.</p>
            ) : (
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
                  {dashboard.recentRooms.map((room) => (
                    <tr
                      key={room.id}
                      onClick={() => navigate(`/room/${room.room_id}`)}
                      className="hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-3.5 font-medium text-gray-800 dark:text-gray-200">
                        <div className="flex items-center gap-2">
                          {room.is_private && (
                            <Lock className="h-3.5 w-3.5 text-amber-500" />
                          )}
                          {room.name}
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300">
                          {room.participants} Active
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-gray-400 dark:text-gray-500 text-xs">
                        {formatCreatedAt(room.created_at)}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            room.status === "Active"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                              : "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                              room.status === "Active" ? "bg-emerald-500" : "bg-gray-400"
                            }`}
                          />
                          {room.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
            Quick Actions
          </h3>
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
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {action.title}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                      {action.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="dark:bg-gray-950 bg-white p-6 rounded-2xl shadow-sm border dark:border-gray-800/60 border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Recent Log & Activities
            </h3>
            <span className="flex items-center text-xs text-gray-400 dark:text-gray-500">
              <Clock className="w-3.5 h-3.5 mr-1" /> Updated continuously
            </span>
          </div>
          {dashboard.recentActivities.length === 0 ? (
            <p className="text-sm text-gray-400">No recent activity yet.</p>
          ) : (
            <div className="relative pl-4 border-l-2 border-gray-100 dark:border-gray-800 space-y-6 ml-2">
              {dashboard.recentActivities.map((activity) => (
                <div key={activity.id} className="relative group">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-500 border-4 border-white dark:border-gray-950 group-hover:scale-125 transition-transform" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <div>
                      <span className="text-sm font-bold text-gray-800 dark:text-gray-200">
                        {activity.user}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400 ml-1.5">
                        {activity.action}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                      {formatRelativeTime(activity.time)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={createRoomModal}
        onClose={() => setCreateRoomModal(false)}
        title="Create New Room"
      >
        <CreateRoomForm onClose={() => setCreateRoomModal(false)} />
      </Modal>
      <Modal
        isOpen={joinRoomModal}
        onClose={() => setJoinRoomModal(false)}
        title="Join Room"
      >
        <JoinRoomForm onClose={() => setJoinRoomModal(false)} />
      </Modal>
      <Modal
        isOpen={instantMeetingModal}
        onClose={() => setInstantMeetingModal(false)}
        title="Instant Meeting"
      >
        <InstantMeeting onClose={() => setInstantMeetingModal(false)} />
      </Modal>
    </div>
  );
};

export default Dashboard;
