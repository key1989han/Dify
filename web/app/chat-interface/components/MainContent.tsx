import React from "react";

interface App {
  id: string;
  name: string;
}

interface MainContentProps {
  selectedApp: App;
}

const MainContent: React.FC<MainContentProps> = ({ selectedApp }) => (
  <div className="w-3/4 p-4 transition-all duration-500">
    <iframe
      key={selectedApp.id} // Add key to force re-render on app change
      src={`http://localhost/chatbot/${selectedApp.id}`}
      style={{ width: "100%", height: "100%", minHeight: "700px" }}
      frameBorder="0"
      allow="microphone"
      className="transition-opacity duration-500 opacity-100"
    ></iframe>
  </div>
);

export default MainContent;