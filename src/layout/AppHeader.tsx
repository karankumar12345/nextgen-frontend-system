import React, { useState } from "react";
import { useSidebar } from "../context/SidebarContext";
import { Menu, Moon, Sun } from "lucide-react";
import { useSelector } from "react-redux";

const AppHeader = () => {
  const { toggleSidebar, toggleMobileSidebar } = useSidebar();
  const [darkMode, setDarkMode] = useState(false);
 const user =useSelector((state: any) => state.auth.user);

  const handleToggle = () => {
    if (window.innerWidth >= 768) {
      toggleSidebar();
    } else {
      console.log("Toggling mobile sidebar");
      toggleMobileSidebar();
    }
  };

  const handleThemeToggle = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    setDarkMode(!darkMode);
  };

  return (
    <header className="sticky top-0 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 z-[500]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 px-3 sm:px-4 py-2 sm:py-3">
        {/* Left: Menu Button */}
        <button
          onClick={handleToggle}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </button>

    

       
        {/* user avatar or additional content can go here */}
        <div className="flex items-center gap-3">
             <button
          onClick={handleThemeToggle}
          className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-amber-500" />
          ) : (
            <Moon className="w-5 h-5 text-gray-700" />
          )}
        </button>
         {/* User Name first Letter in Circle or Avatar */}
          <div className="h-10 w-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
        {user?.profile_pic ? (
          <img
            src={user.profile_pic}
            alt="User Avatar"
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="h-10 w-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
            {user?.full_name?.charAt(0).toUpperCase()}
          </div>
        )}
      </div>  
      </div>
      </div>
    </header>
  );
};
export default AppHeader;