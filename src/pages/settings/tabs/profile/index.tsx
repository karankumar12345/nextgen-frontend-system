import React from "react";
import { useSelector } from "react-redux";

export const ProfileTab = () => {

    const user = useSelector(
        (state: any) => state.auth?.user
    );

    return (
        <div className="space-y-6 pr-2 "> 

         <div className="bg-gray-200 dark:bg-gray-800 p-6 rounded-xl shadow-2xl ">

               <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-6 border-b border-gray-100 dark:border-gray-800">

                {user?.profile_pic ? (

                    <img
                        src={user.profile_pic}
                        alt="Profile"
                        className="w-20 h-20 rounded-full object-cover ring-4 ring-blue-500/10"
                    />

                ) : (

                    <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold">

                        {user?.full_name?.charAt(0) || "U"}

                    </div>

                )}



            </div>

            <div className="space-y-4">

                <div>
                    <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                        Full Name
                    </span>

                    <p className="text-base font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900/40 p-3 rounded-xl">
                        {user?.full_name || "N/A"}
                    </p>
                </div>

                <div>
                    <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                        Username
                    </span>

                    <p className="text-base font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900/40 p-3 rounded-xl">
                        @{user?.username || "username"}
                    </p>
                </div>

                <div>
                    <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                        Email
                    </span>

                    <p className="text-base font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900/40 p-3 rounded-xl">
                        {user?.email || "email@example.com"}
                    </p>
                </div>

            </div>
         </div>
        </div>
    );
};