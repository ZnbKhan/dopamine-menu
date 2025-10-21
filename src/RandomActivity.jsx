import React, { useState } from "react";
import { menuSections } from "./data";

export default function RandomActivity({
  className = "",
  buttonClassName = "",
  buttonLabel = "🎲 Pick a Random Activity",
  resultClassName = "",
}) {
  const [activity, setActivity] = useState(null);

  function pickRandom() {
    const allItems = menuSections.flatMap((sec) => sec.items);
    const random = allItems[Math.floor(Math.random() * allItems.length)];
    setActivity(random);
  }

  return (
    <div className={`text-center ${className}`.trim()}>
      <button
        onClick={pickRandom}
        className={`px-6 py-3 bg-rose-500 text-white rounded-xl shadow hover:scale-95 transition ${buttonClassName}`.trim()}
      >
        {buttonLabel}
      </button>
      {activity && (
        <div className={`mt-4 text-lg text-rose-600 ${resultClassName}`.trim()}>
          Try: {activity.emoji} <span className="font-medium">{activity.label}</span>
        </div>
      )}
    </div>
  );
}
