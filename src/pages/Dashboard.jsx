import { useState, useEffect } from "react";
import { Award, Sun, Moon } from "lucide-react";
import Sidebar from "../components/dashboard/Sidebar";
import EnrolledCourses from "../components/dashboard/EnrolledCourses";
import RecentlyViewed from "../components/dashboard/RecentlyViewed";

const dummyCourses = [
  { id: 1, title: "React Fundamentals", instructor: "John Doe", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", progress: 85 },
  { id: 2, title: "Tailwind CSS", instructor: "Jane Smith", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", progress: 100 },
  { id: 3, title: "Node.js Backend", instructor: "Ali Khan", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg", progress: 40 },
  { id: 4, title: "SQL & Databases", instructor: "Sara Lee", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", progress: 100 },
];

const dummyLessons = [
  { id: 1, title: "Introduction to Hooks", course: "React Fundamentals" },
  { id: 2, title: "Flexbox & Grid in Tailwind", course: "Tailwind CSS" },
  { id: 3, title: "REST API with Express", course: "Node.js Backend" },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("My Courses");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 py-16 px-6 md:px-10 lg:px-20 space-y-8">

        {/* Dark Mode Toggle */}
        <div className="flex justify-end">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium font-[Inter] border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md transition duration-300"
          >
            {darkMode ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-blue-600" />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {activeTab === "My Courses" && (
          <div className="space-y-8">
            <EnrolledCourses courses={dummyCourses} />
            <RecentlyViewed lessons={dummyLessons} />
          </div>
        )}

        {activeTab === "Progress" && (
          <div className="space-y-4">
            <h3 className="font-[Poppins] text-3xl font-semibold text-gray-900 dark:text-gray-100">
              Progress Overview
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {dummyCourses.map((course) => (
                <div key={course.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-md">
                  <div className="flex justify-between items-center mb-3">
                    <p className="font-[Poppins] font-semibold text-gray-900 dark:text-gray-100">
                      {course.title}
                    </p>
                    {course.progress === 100 ? (
                      <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">Completed</span>
                    ) : (
                      <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">In Progress</span>
                    )}
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 font-[Inter] mb-1">
                    <span>{course.progress}% complete</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Certificates" && (
          <div className="space-y-4">
            <h3 className="font-[Poppins] text-3xl font-semibold text-gray-900 dark:text-gray-100">
              My Certificates
            </h3>
            <div className="space-y-4">
              {dummyCourses
                .filter((c) => c.progress === 100)
                .map((course) => (
                  <div key={course.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-md flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Award size={24} className="text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="font-[Poppins] font-semibold text-gray-900 dark:text-gray-100">{course.title}</p>
                      <p className="font-[Inter] text-sm text-gray-500 dark:text-gray-400">Issued: June 2026</p>
                    </div>
                    <button className="ml-auto bg-green-500 text-white text-sm font-medium px-4 py-2 rounded-xl font-[Inter] hover:bg-green-600 transition duration-300">
                      Download
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;