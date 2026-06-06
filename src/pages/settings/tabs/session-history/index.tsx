import React from "react";
import {
    Laptop,
    Smartphone,
    Globe,
    LogOut,
    MapPin,
    Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGetSessionsQuery, useLogoutFromAllDevicesMutation } from "../../../../redux/services/auth/authApi";

const SessionTabs = () => {
    const navigate =useNavigate();
    const { data, isLoading } = useGetSessionsQuery(undefined);

    const [logoutFromAllDevices] = useLogoutFromAllDevicesMutation(undefined);
    // const [logoutFromSelectedDevices] = useLogoutFromSelectedDevicesMutation(undefined);
    const HandleLogoutFromAllDevices = async () => {
        logoutFromAllDevices(undefined);
        navigate("/login");
    }

    const sessions = data?.data || [];

    const formatIndianTime = (date: string) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-10">
                <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Active Sessions
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Manage devices currently signed into your account.
                    </p>
                </div>

                {/* Logout All Devices */}
                <button
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg"
                    onClick={HandleLogoutFromAllDevices} >

                    <LogOut size={18} />
                    Logout All Devices
                </button>
            </div>

            {/* Sessions */}
            {sessions.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    {sessions.map((session: any) => (
                        <div
                            key={session.id}
                            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            {/* Top */}
                            <div className="flex justify-between items-start mb-5">

                                <div className="flex gap-3 items-center">
                                    <div className="bg-blue-100 dark:bg-blue-900/40 p-3 rounded-xl">
                                        {session.device_info?.toLowerCase().includes("mobile") ? (
                                            <Smartphone className="text-blue-600" />
                                        ) : (
                                            <Laptop className="text-blue-600" />
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                                            {session.device_info || "Unknown Device"}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Session ID: {session.id}
                                        </p>
                                    </div>
                                </div>

                                {session.is_current && (
                                    <span className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
                                        Current Device
                                    </span>
                                )}
                            </div>

                            {/* Details */}
                            <div className="space-y-3 text-sm">

                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                    <Globe size={16} />
                                    <span>IP: {session.ip_address || "Unknown"}</span>
                                </div>

                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                    <MapPin size={16} />
                                    <span>{session.location || "India"}</span>
                                </div>

                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                    <Clock size={16} />
                                    <span>
                                        Last Active: {formatIndianTime(session.last_used_at)}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                    <Clock size={16} />
                                    <span>
                                        Expires: {formatIndianTime(session.expires_at)}
                                    </span>
                                </div>
                            </div>

                            {/* Bottom */}
                            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">

                                {/* <button className="text-red-500 hover:text-red-600 text-sm font-medium"
                                    onClick={() => HandleLogoutFromSelectedDevices(session.id)}
                                >
                                    Logout This Device
                                </button> */}

                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 text-center">

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        No Active Sessions
                    </h3>

                    <p className="text-gray-500 mt-2">
                        You currently have no active login sessions.
                    </p>

                </div>
            )}
        </div>
    );
};

export default SessionTabs;