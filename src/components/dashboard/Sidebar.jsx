import { BookOpen, BarChart2, Award } from "lucide-react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: "My Courses", icon: BookOpen },
    { name: "Progress", icon: BarChart2 },
    { name: "Certificates", icon: Award },
  ];

  return (
    <aside className="w-56 min-h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col gap-2 shadow-lg">
      <h2 className="font-[Poppins] text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Dashboard
      </h2>

      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`w-full text-left px-6 py-3 rounded-xl font-medium font-[Inter] transition duration-300 flex items-center gap-3
              ${activeTab === tab.name
                ? "bg-blue-600 text-white"
                : "border border-blue-600 text-blue-600 hover:bg-blue-50"
              }`}
          >
            <Icon
              size={18}
              className={activeTab === tab.name ? "text-white" : "text-purple-600"}
            />
            {tab.name}
          </button>
        );
      })}

      <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-300 font-semibold text-sm">
            AF
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 font-[Inter]">Alishba Fiaz</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-[Inter]">Student</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;