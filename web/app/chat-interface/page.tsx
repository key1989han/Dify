"use client";
import React, { useState } from "react";
import AppList from "./components/AppList";
import History from "./components/History";
import MainContent from "./components/MainContent";

const apps = [
  { id: "ALnGXjgQJvofHIJY", name: "AI App 1" },
  { id: "jESRLvvvpCQ6GKdq", name: "AI App 2" },
  { id: "ZlgNbypGVL3UIYnd", name: "AI App 3" },
  { id: "gnoCZlNCLFeabN7u", name: "AI App 4" },
];

const ChatInterface = () => {
  const [selectedApp, setSelectedApp] = useState(apps[0]);
  const [history, setHistory] = useState<Record<string, string[]>>({
    ALnGXjgQJvofHIJY: ["Chat 1 with App 1", "Chat 2 with App 1"],
    jESRLvvvpCQ6GKdq: ["Chat 1 with App 2"],
    ZlgNbypGVL3UIYnd: [],
    gnoCZlNCLFeabN7u: ["Chat 1 with App 4"],
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSelectApp = (app: { id: string; name: string }) => {
    setSelectedApp(app);
  };

  const addHistoryItem = (appId: string, item: string) => {
    setHistory((prevHistory) => ({
      ...prevHistory,
      [appId]: [...(prevHistory[appId] || []), item],
    }));
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`bg-white border-r transition-all duration-300 ${sidebarOpen ? 'w-1/4' : 'w-0'}`}>
        <AppList
          apps={apps}
          selectedApp={selectedApp}
          onSelectApp={handleSelectApp}
        />
        <History history={history[selectedApp.id] || []} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-4">
          {sidebarOpen ? 'Close' : 'Open'} Menu
        </button>
        <MainContent selectedApp={selectedApp} />
      </div>
    </div>
  );
};

export default ChatInterface;