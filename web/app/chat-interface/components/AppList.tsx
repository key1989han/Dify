import React from "react";

interface App {
  id: string;
  name: string;
}

interface AppListProps {
  apps: App[];
  selectedApp: App;
  onSelectApp: (app: App) => void;
}

const AppList: React.FC<AppListProps> = ({ apps, selectedApp, onSelectApp }) => (
  <div className="p-4">
    <h2 className="text-lg font-semibold">AI Applications</h2>
    <ul>
      {apps.map((app) => (
        <li
          key={app.id}
          className={`p-2 cursor-pointer rounded-md ${
            selectedApp.id === app.id ? "bg-gray-200" : ""
          }`}
          onClick={() => onSelectApp(app)}
        >
          {app.name}
        </li>
      ))}
    </ul>
  </div>
);

export default AppList;