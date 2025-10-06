import React, { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import OverviewSection from "../pages/OvContent";
import Reports from "./Reports";
import AllUsers from "./AllUser";

const tabs = ["Overview", "Reports", "All Users", "Corporate Users"];

export default function Dashboard() {
  const [tab, setTab] = useState("Overview");
  const { user, logout } = useAuth();

  return (
    <div className="flex h-screen">
      {/* Side Panel */}
      <div className="w-56 bg-gray-100 p-4">
        <div className="mb-8">
          <img src="/logo.png" alt="Logo" className="w-30" />
        </div>
        {tabs.map(t => (
          <div 
            key={t} 
            className={`my-3 cursor-pointer px-3 py-2 rounded-lg transition duration-200 ${
              tab === t 
                ? "font-bold bg-blue-600 text-white" 
                : "font-normal text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setTab(t)}
          >
            {t}
          </div>
        ))}
        <button 
          onClick={logout} 
          className="mt-8 w-full bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition duration-200"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white">
        {/* Top Bar */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-white shadow-sm">
          <div className="font-bold text-xl text-gray-800">{tab}</div>
          <div className="flex items-center gap-4">
            <span className="text-2xl cursor-pointer hover:scale-110 transition-transform">🔔</span>
            <span className="text-gray-700 font-medium">{user?.name} <span className="text-gray-500">({user?.title})</span></span>
          </div>
        </div>

        {/* Banner */}
        {/* <div className="bg-indigo-100 px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-800 m-0">{tab} Page</h1>
        </div> */}

        {/* Body */}
        <div className="p-6">
          {/* Render tab content here */}
          {tab === "Overview" && <OverviewSection />}
          {tab === "Reports" && <div className="text-gray-600 text-lg"><Reports/></div>}
          {tab === "All Users" && <div className="text-gray-600 text-lg"><AllUsers/></div>}
          {tab === "Corporate Users" && <div className="text-gray-600 text-lg">Corporate Users content goes here.</div>}
        </div>
      </div>
    </div>
  );
}