import React from "react";
import { NavLink } from "react-router-dom";
import { Home, LogOut, Settings, Users, X } from "lucide-react";
import { useSidebar } from "../hooks/useSidebar";
import { useLogoutUserMutation } from "../redux/services/auth/authApi";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const AppSidebar = () => {
  const navigate = useNavigate();
  const { isExpanded, isMobileOpen, toggleMobileSidebar } = useSidebar();
  const user = useSelector((state: any) => state.auth?.user);
  const isSuperAdmin = user?.role_id === 1;
  const menuadmin = [
    { name: "Home", path: "/dashboard", icon: Home },

    { name: "Settings", path: "/settings", icon: Settings },

  ];
  const superAdminMenu = [
    { name: "Home", path: "/dashboard", icon: Home },
    { name: "Users", path: "/users", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings },

  ];

  const menu = isSuperAdmin ? superAdminMenu : menuadmin;

  const isOpen = isExpanded || isMobileOpen;
  const sidebarWidth = isOpen ? "w-64" : "w-20";

  const handleClick = () => {
    if (isMobileOpen) toggleMobileSidebar();
  };
  const [logout] = useLogoutUserMutation();
  const handleLogout = () => {
    logout(undefined);
    navigate("/login");
  }

  return (
    <>
      {/* 1. MOBILE OVERLAY (यह मोबाइल पर पीछे का हिस्सा काला करेगा ताकि साइडबार साफ दिखे) */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[9998] md:hidden"
          onClick={toggleMobileSidebar}
        />
      )}

      {/* 2. SIDEBAR MAIN */}
      <aside
        className={`h-screen flex flex-col px-4 py-6 transition-all duration-300
        border border-gray-200/50 dark:border-gray-800 bg-white dark:bg-gray-900
        ${sidebarWidth}
        ${isMobileOpen
            ? "fixed top-0 left-0 z-[9999] translate-x-0 shadow-2xl w-64" // मोबाइल पर ओपन होने पर फुल दिखेगा
            : "fixed -translate-x-full md:translate-x-0 md:relative" // डिफ़ॉल्ट छुपा रहेगा
          }`}
      >

        <div className="w-full h-16 mb-6 flex items-center justify-between md:justify-center rounded-lg">
          <img
            src="https://i.pinimg.com/originals/f4/b6/e2/f4b6e21fe48ac204d9f02875f877ba3e.jpg"
            alt="Logo"
            className="h-16 w-12 md:w-full object-cover rounded-lg"
          />


          {isMobileOpen && (
            <button
              onClick={toggleMobileSidebar}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg md:hidden"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* MENU */}
        <nav className="flex-1 flex flex-col space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleClick}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 relative
                  ${isActive
                    ? "bg-blue-500/10 text-blue-500 shadow-sm"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`absolute left-0 top-2 bottom-2 w-1 rounded-full transition-all
                      ${isActive ? "bg-blue-500" : "bg-transparent"}`}
                    />

                    <Icon className="w-5 h-5 flex-shrink-0" />

                    {isOpen && (
                      <span className="text-sm font-medium">{item.name}</span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg
            text-gray-500 hover:text-red-500 hover:bg-red-500/10 transition"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            {isOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default AppSidebar;