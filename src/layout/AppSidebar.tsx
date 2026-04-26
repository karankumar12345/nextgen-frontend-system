import React from "react";
import { NavLink } from "react-router-dom";
import { Home, LogOut, Settings, Users } from "lucide-react";
import { useSidebar } from "../hooks/useSidebar";

const AppSidebar = () => {
  const { isExpanded, isMobileOpen, toggleMobileSidebar } = useSidebar();

  const menu = [
    { name: "Home", path: "/", icon: Home },
    { name: "Users", path: "/auth", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  const isOpen = isExpanded || isMobileOpen;

  const handleClick = () => {
    if (isMobileOpen) toggleMobileSidebar();
  };

  const sidebarWidth = isOpen ? "w-64" : "w-20";

  return (
    <aside
      className={`h-screen flex flex-col px-4 py-6 transition-all duration-300
      border border-gray-200/50 dark:border-gray-800 rounded-lg
      ${sidebarWidth}
      ${isMobileOpen ? "fixed top-4 left-4 z-50" : "relative"}
      md:relative md:rounded-none`}
    >
      {/* LOGO */}
      <div
        className="w-full h-16 mb-6 flex items-center justify-center rounded-lg
       "
      >
        <img
          src="https://i.pinimg.com/originals/f4/b6/e2/f4b6e21fe48ac204d9f02875f877ba3e.jpg"
          alt="Logo"
          className="h-16 w-full object-cover rounded-lg"
        />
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
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 relative hover:text-red-500 hover:bg-red-500/10 dark:hover:bg-red-800/10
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
                    <span className="text-sm font-medium">
                      {item.name}
                    </span>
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
        >
          <LogOut className="w-5 h-5" />
          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;