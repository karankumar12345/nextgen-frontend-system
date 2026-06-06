import React from "react";
export type TabName =
  | "Profile"
  | "ChangePassword"
   |"Session";


type TopTabsProps = {
  activeTab: TabName;
  setActiveTab: React.Dispatch<
    React.SetStateAction<TabName>
  >;
};

const tabs = [
  { id: "Profile" },
    { id: "ChangePassword" },
    { id: "Session" },
 
] as const;

const TopTabs: React.FC<TopTabsProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="bg-primary dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 relative z-10">

      <div className="flex items-center space-x-2 overflow-x-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-800 px-2 py-4">

        {tabs.map(({ id }) => (

          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`relative px-4 py-2 font-normal transition-all duration-200 text-color rounded-lg flex items-center gap-1 sm:gap-2 min-w-[4rem] sm:min-w-[8em] justify-center ${
              activeTab === id
                ? "bg-secondary-500 shadow-lg shadow-secondary-500/20 text-white"
                : "hover:bg-gray-100 dark:hover:bg-primary/5"
            }`}
          >
            <span className="sm:truncate">
              {id}
            </span>

          </button>

        ))}
      </div>
    </div>
  );
};

export default TopTabs;