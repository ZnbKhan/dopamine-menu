import React, { useState, useEffect } from "react";
import MindfulSplash from "./MindfulSplash";
import DopamineMenu from "./DopamineMenu";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center p-6">
      {showSplash ? <MindfulSplash onStart={() => setShowSplash(false)} /> : <DopamineMenu />}
    </div>
  );
}
