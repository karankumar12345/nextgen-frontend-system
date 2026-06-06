import React from "react";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import Backdrop from "./backdrop";

const LayoutContent = () => {
  const { isExpanded, isMobileOpen } = useSidebar();
  return (
  
    <div className="h-screen w-screen overflow-hidden bg-gray-50 dark:bg-gray-950 flex">

      {/* Sidebar Section */}
      <div className="fixed top-0 left-0 h-screen z-[500]">
        <AppSidebar />
        <Backdrop />
      </div>

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col h-screen transition-all duration-300 ease-in-out
          ${isExpanded ? "md:ml-[var(--menu-width-l1)]" : "md:ml-[var(--menu-width-l2)]"}
          ${isMobileOpen ? "ml-0" : ""}`}
      >
        {/* Header - Isko fixed height par lock kiya */}
        <div className="sticky top-0 z-[400] w-full bg-white dark:bg-gray-900 shadow-sm flex-shrink-0">
          <AppHeader />
        </div>

        {/* Scrollable Content - Sirf yeh div scroll hoga */}
        <div className="flex-1 overflow-y-auto p-4 bg-white dark:bg-gray-900 md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};



const AppLayout: React.FC = () => {

  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;