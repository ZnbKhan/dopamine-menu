import React from "react";

export default function MindfulSplash({ onStart }) {
  return (
    <div
      role="dialog"
      aria-label="Mindful start screen"
      className="max-w-2xl w-full rounded-3xl p-8 md:p-12 shadow-2xl text-center bg-white/80 backdrop-blur-sm border border-rose-50"
      style={{ animation: "pop .35s ease" }}
    >
      <div className="mb-4 inline-block px-4 py-2 rounded-full bg-rose-100/70">
        <h1 className="text-2xl md:text-3xl font-handwriting text-rose-600">Dopamine Menu</h1>
      </div>

      <p className="text-lg md:text-xl text-rose-600 font-medium">No more brain rot: let's hold off time.</p>

      <p className="text-sm md:text-base text-rose-500 max-w-xl mx-auto mt-3 leading-relaxed">
        Replace doomscrolling with a tiny reset. Try one of the quick mood-boosters below:
      </p>

      <ul className="mt-6 grid grid-cols-1 gap-3 text-left max-w-md mx-auto sm:grid-cols-2">
        <li className="flex items-start gap-3 p-2 rounded-xl bg-white/70">
          <div className="text-2xl">🎧</div>
          <div>
            <div className="font-medium text-rose-700">Play a 2-song boost</div>
            <div className="text-xs text-rose-400">Pick something bright and short</div>
          </div>
        </li>
        <li className="flex items-start gap-3 p-2 rounded-xl bg-white/70">
          <div className="text-2xl">🚶</div>
          <div>
            <div className="font-medium text-rose-700">Stand & stretch</div>
            <div className="text-xs text-rose-400">2–3 minutes of simple stretches</div>
          </div>
        </li>
        <li className="flex items-start gap-3 p-2 rounded-xl bg-white/70">
          <div className="text-2xl">🧘</div>
          <div>
            <div className="font-medium text-rose-700">Breathe 4–4–4</div>
            <div className="text-xs text-rose-400">In 4s — hold 4s — out 4s</div>
          </div>
        </li>
        <li className="flex items-start gap-3 p-2 rounded-xl bg-white/70">
          <div className="text-2xl">☕</div>
          <div>
            <div className="font-medium text-rose-700">Drink a glass of water</div>
            <div className="text-xs text-rose-400">Hydration = clear head</div>
          </div>
        </li>
      </ul>

      <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
        <button onClick={onStart} className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-rose-500 text-white font-medium shadow hover:scale-[0.995] active:scale-[0.98] transition">Start Journey</button>
      </div>

      <div className="mt-3 text-xs text-rose-300">Or just relax—loading finishes automatically in a moment.</div>

      <style>{`
        @keyframes pop { from { transform: translateY(8px) scale(.98); opacity: 0 } to { transform: translateY(0) scale(1); opacity: 1 } }
        .font-handwriting { font-family: "Great Vibes", cursive; }
      `}</style>
    </div>
  );
}
