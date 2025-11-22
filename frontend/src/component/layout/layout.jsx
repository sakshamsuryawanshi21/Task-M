// Layout.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import TasksPage from "../tasks/TasksPage";
import LogsPage from "../tasks/LogsPage";
import Navbar from "./Navbar";

const Layout = () => {
  const [currentPage, setCurrentPage] = useState("tasks");

  return (
    <div className="flex bg-[#070B14] min-h-screen text-white"> 
      {/* Sidebar */}
      <Sidebar setCurrentPage={setCurrentPage} />

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOP NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <div className="p-6 bg-[#0B0F1A] min-h-screen">
          {currentPage === "tasks" && <TasksPage />}
          {currentPage === "logs" && <LogsPage />}
        </div>

      </div>
    </div>
  );
};

export default Layout;
