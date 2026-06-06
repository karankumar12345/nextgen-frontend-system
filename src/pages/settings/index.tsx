import React, { useState } from "react";
import TopTabs from "./tabs/TabName";
import { ProfileTab } from "./tabs/profile";
import { ChangePassword } from "./tabs/change-password";
import SessionTabs from "./tabs/session-history";

export type TabName =
  | "Profile"
  | "ChangePassword"
  | "Session";


const SettingPage = () => {
  const [activeTab, setActiveTab] = useState<TabName>("Profile");

  const renderTabContent = (tab: TabName) => {
    switch (tab) {
      case "Profile":
        return <ProfileTab />;
      case "ChangePassword":
        return <ChangePassword />;

      case "Session":
        return <SessionTabs />
      default:
        return <div>Coming Soon...</div>;
    }
  };

  return (
    // h-full aur flex-col ensure karega ki ye main container se bahar na bhaage
    <div className="flex flex-col bg-white dark:bg-gray-900 h-full dark:text-white">

      {/* Tabs Wrapper: fixed header inside settings, sticky & flex-shrink-0 */}
      <div className="sticky top-0 z-[300] flex-shrink-0 bg-gray-100 dark:bg-gray-900 pb-2">
        <TopTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>

      {/* Tab Dynamic Content: Only this section will scroll vertically */}
      <div className="flex-1 overflow-y-auto pt-4 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-800">
        <div className="lg:pr-4">
          {renderTabContent(activeTab)}
        </div>
      </div>
    </div>
  );
};

export default SettingPage;