import React from "react";

interface HistoryProps {
  history: string[];
}

const History: React.FC<HistoryProps> = ({ history }) => (
  <div className="p-4 border-t">
    <h2 className="text-lg font-semibold">History</h2>
    <ul>
      {history.map((item, index) => (
        <li key={index} className="p-2">{item}</li>
      ))}
    </ul>
  </div>
);

export default History;