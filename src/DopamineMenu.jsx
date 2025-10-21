import React, { useState, useEffect, useMemo, useRef } from "react";
import { menuSections } from "./data";
import RandomActivity from "./RandomActivity";
import MyActivities from "./MyActivities";

const CUSTOM_ACTIVITIES_EVENT = "custom-activities-update";

const SECTION_RULES = {
  starters: { durationMinutes: 5, points: 5 },
  sides: { durationMinutes: 10, points: 8 },
  mains: { durationMinutes: 30, points: 15 },
  desserts: { durationMinutes: 15, points: 6 },
  specials: { durationMinutes: 45, points: 20 },
  custom: { durationMinutes: 10, points: 7 },
};

function getRules(sectionId) {
  return SECTION_RULES[sectionId] || SECTION_RULES.custom;
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function TimedActivity({ item, sectionId, onSuccess, onFail, onDelete }) {
  const [status, setStatus] = useState("idle"); // idle | running | success | failed
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);
  const rules = getRules(sectionId);
  const isCustomItem = Boolean(item.isCustom);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (status !== "running" || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1000;
        if (next <= 0) {
          clearInterval(interval);
          timerRef.current = null;
          setStatus("failed");
          if (typeof onFail === "function") onFail(rules.points, item);
          return 0;
        }
        return next;
      });
    }, 1000);

    timerRef.current = interval;

    return () => clearInterval(interval);
  }, [status, timeLeft]);

  function handleStart() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTimeLeft(rules.durationMinutes * 60 * 1000);
    setStatus("running");
  }

  function handleDone() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStatus((prev) => {
      if (prev === "running") {
        if (typeof onSuccess === "function") onSuccess(rules.points, item);
        return "success";
      }
      return prev;
    });
  }

  const isRunning = status === "running";
  const displayTime = isRunning ? formatTime(timeLeft) : formatTime(rules.durationMinutes * 60 * 1000);
  const resultTone = status === "success" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500";

  return (
    <li className="p-3 rounded-lg border border-rose-50 bg-white/80 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <span className="text-2xl">{item.emoji}</span>
        <div className="flex-1">
          <div className="font-medium text-rose-600">{item.label}</div>
          <div className="text-xs text-rose-400">
            {rules.durationMinutes} min • {rules.points} points{item.isCustom ? " • Added by you" : ""}
          </div>
        </div>
        {isCustomItem && (
          <button
            onClick={() => onDelete?.(item)}
            className="self-start rounded-full border border-rose-200 px-3 py-1 text-xs text-rose-400 hover:border-rose-300 hover:text-rose-600 transition sm:self-auto"
          >
            Remove
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <span className={`text-sm font-mono ${isRunning ? "text-rose-500" : "text-rose-300"}`}>{displayTime}</span>
        <button
          onClick={handleStart}
          className="px-3 py-2 rounded-lg bg-rose-500 text-white text-sm sm:px-4"
        >
          {isRunning ? "Restart" : "Start"}
        </button>
        <button
          onClick={handleDone}
          className="px-3 py-2 rounded-lg border border-rose-200 text-sm text-rose-500 disabled:opacity-40 sm:px-4"
          disabled={!isRunning}
        >
          Done
        </button>
      </div>

      {(status === "success" || status === "failed") && (
        <div className={`mt-3 rounded-xl px-3 py-2 text-xs font-semibold ${resultTone}`}>
          {status === "success" ? `Yes! +${rules.points} pts banked` : "Timer ran out — better luck next time"}
        </div>
      )}
    </li>
  );
}

export default function DopamineMenu() {
  const [customs, setCustoms] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("custom_activities") || "[]");
      return Array.isArray(saved)
        ? saved.map((item) => ({ ...item, section: item.section || "custom" }))
        : [];
    } catch {
      return [];
    }
  });
  const [activeSection, setActiveSection] = useState(menuSections[0]?.id || "starters");
  const [score, setScore] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("dopamine_score") || "0");
      return Number.isFinite(stored) ? stored : 0;
    } catch {
      return 0;
    }
  });
  const [recentBadge, setRecentBadge] = useState(null);
  const badgeTimeoutRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("custom_activities") || "[]");
      const normalized = Array.isArray(saved)
        ? saved.map((item) => ({ ...item, section: item.section || "custom" }))
        : [];
      setCustoms(normalized);
    } catch (e) {
      setCustoms([]);
    }
  }, []);

  useEffect(() => {
    function handleCustomUpdate(event) {
      const next = event?.detail;
      if (Array.isArray(next)) {
        setCustoms(next.map((item) => ({ ...item, section: item.section || "custom" })));
      }
    }

    window.addEventListener(CUSTOM_ACTIVITIES_EVENT, handleCustomUpdate);
    return () => window.removeEventListener(CUSTOM_ACTIVITIES_EVENT, handleCustomUpdate);
  }, []);

  useEffect(() => {
    localStorage.setItem("dopamine_score", JSON.stringify(score));
  }, [score]);

  useEffect(() => {
    return () => {
      if (badgeTimeoutRef.current) clearTimeout(badgeTimeoutRef.current);
    };
  }, []);

  function updateCustoms(list) {
    setCustoms(Array.isArray(list) ? list.map((item) => ({ ...item, section: item.section || "custom" })) : []);
  }

  // allow MyActivities to notify parent when customs change
  function handleCustomChange(list) {
    updateCustoms(list);
  }

  function handleActivityComplete(points, item) {
    setScore((prev) => prev + points);
    setRecentBadge({ type: "success", points, label: item.label });
    if (badgeTimeoutRef.current) clearTimeout(badgeTimeoutRef.current);
    badgeTimeoutRef.current = setTimeout(() => setRecentBadge(null), 3500);
  }

  function handleActivityFail(points, item) {
    const penalty = Math.min(points, 3);
    setScore((prev) => Math.max(0, prev - penalty));
    setRecentBadge({ type: "fail", points: penalty, label: item.label });
    if (badgeTimeoutRef.current) clearTimeout(badgeTimeoutRef.current);
    badgeTimeoutRef.current = setTimeout(() => setRecentBadge(null), 3500);
  }

  const combinedSections = useMemo(() => {
    const augmentItems = (list) =>
      list.map((item) => ({
        ...item,
        id: `custom-${item.id}`,
        isCustom: true,
      }));

    const baseSections = menuSections.map((sec) => ({
      ...sec,
      items: sec.items.concat(
        augmentItems(customs.filter((item) => item.section === sec.id))
      ),
    }));

    const customOnlyItems = augmentItems(customs.filter((item) => item.section === "custom"));

    if (customOnlyItems.length > 0) {
      baseSections.push({
        id: "custom",
        title: "My Collection",
        subtitle: "Your personal saved activities",
        icon: "🧺",
        items: customOnlyItems,
      });
    }

    return baseSections;
  }, [customs]);

  useEffect(() => {
    if (combinedSections.length === 0) return;
    if (!combinedSections.some((sec) => sec.id === activeSection)) {
      setActiveSection(combinedSections[0].id);
    }
  }, [combinedSections, activeSection]);

  const activeSectionData = combinedSections.find((sec) => sec.id === activeSection) || combinedSections[0];

  function handleDeleteCustom(item) {
    const next = customs.filter((a) => a.id !== item.id);
    updateCustoms(next);
    localStorage.setItem("custom_activities", JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(CUSTOM_ACTIVITIES_EVENT, { detail: next }));
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-rose-600">Dopamine Menu</h1>
        <p className="text-rose-400 mt-2">Pick a mindful activity instead of doomscrolling</p>
      </header>

      <section className="relative mb-6 overflow-hidden rounded-3xl border border-rose-100 bg-gradient-to-r from-rose-50 via-white to-rose-50 p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-sm uppercase tracking-wide text-rose-400">Total points</div>
            <div className="text-4xl md:text-5xl font-bold text-rose-600">{score}</div>
            <div className="text-xs text-rose-400 mt-1">Stay consistent to keep stacking dopamine boosts.</div>
          </div>
          <div className="flex flex-1 flex-col gap-3 md:items-end">
            <p className="text-sm text-rose-500/80">
              Need inspo? Let the wheel pick something playful for you.
            </p>
            <RandomActivity
              className="text-left md:text-right"
              buttonClassName="w-full md:w-auto"
              buttonLabel="✨ Surprise Me"
              resultClassName="text-sm"
            />
          </div>
        </div>

        {recentBadge && (
          <div className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-sm ${recentBadge.type === "success" ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-500"}`}>
            {recentBadge.type === "success" ? "🏆" : "⌛"}
            {recentBadge.type === "success"
              ? `+${recentBadge.points} pts for ${recentBadge.label}`
              : `-${recentBadge.points} pts. ${recentBadge.label} slipped away`}
          </div>
        )}
      </section>

      {/* MyActivities sits at the top so custom ideas are easy to reach */}
      <MyActivities onChange={handleCustomChange} />

      <div className="mt-6">
        <div className="flex flex-wrap gap-2">
          {combinedSections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`px-4 py-2 rounded-full border text-sm transition ${activeSection === sec.id ? "bg-rose-500 text-white border-rose-500" : "border-rose-200 text-rose-500 hover:border-rose-400"}`}
            >
              {sec.title}
            </button>
          ))}
        </div>

        {activeSectionData && (
          <section className="mt-4 bg-white rounded-2xl shadow p-5 border border-rose-50">
            <h2 className="text-2xl font-semibold text-rose-500 flex items-center gap-2">
              <span className="text-2xl">{activeSectionData.icon}</span> {activeSectionData.title}
            </h2>
            <p className="text-sm text-rose-400 mb-3">{activeSectionData.subtitle}</p>
            <ul className="space-y-2">
              {activeSectionData.items.map((it) => (
                <TimedActivity
                  key={it.id}
                  item={it}
                  sectionId={activeSectionData.id}
                  onSuccess={handleActivityComplete}
                  onFail={handleActivityFail}
                  onDelete={handleDeleteCustom}
                />
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Show custom activities below */}
      {customs.length > 0 && (
        <section className="max-w-5xl mx-auto p-6 mt-6">
          <h3 className="text-lg font-semibold text-rose-500 mb-3">Your saved activities</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customs.map((it) => (
              <div key={it.id} className="p-3 rounded-lg bg-white/80 border border-rose-50">
                <div className="text-2xl">{it.emoji}</div>
                <div className="mt-2 font-medium">{it.label}</div>
                <button
                  onClick={() => handleDeleteCustom(it)}
                  className="mt-3 text-sm text-rose-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="mt-8 text-center text-sm text-rose-300">Tip: Mix a Starter + a Side for a quick lift</footer>
    </div>
  );
}
