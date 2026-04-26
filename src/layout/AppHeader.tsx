import React, { useState } from "react";
import { useSidebar } from "@/context/SidebarContext";
import { Menu, Moon, Sun } from "lucide-react";

const AppHeader = () => {
  const { toggleSidebar, toggleMobileSidebar } = useSidebar();
  const [darkMode, setDarkMode] = useState(false);

  const handleToggle = () => {
    if (window.innerWidth >= 768) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const handleThemeToggle = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    setDarkMode(!darkMode);
  };

  return (
    <header className="w-full border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg shadow-sm z-[500]">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4">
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
            K
          </div>
          
        </div>
      </div>
    </header>
  );
};
export default AppHeader;