import React from "react";
import { SidebarProvider } from "../context/SidebarContext";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

const LayoutContent = () => {

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <div className="hidden md:block">
        <AppSidebar />
      </div>


      <div className="flex-1 flex flex-col gap-4 p-1 md:gap-6 pr-4 md:pr-4">
        <AppHeader />
        <main>
          <Outlet />
        </main>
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