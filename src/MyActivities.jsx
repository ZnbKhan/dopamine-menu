import React, { useState, useEffect, useRef } from "react";
import { menuSections } from "./data";

const CUSTOM_ACTIVITIES_EVENT = "custom-activities-update";

export default function MyActivities({ onChange }) {
  const [customActivities, setCustomActivities] = useState([]);
  const [emoji, setEmoji] = useState("✨");
  const [label, setLabel] = useState("");
  const [section, setSection] = useState(menuSections[0]?.id || "starters");
  const skipSaveRef = useRef(false);

  const sectionOptions = [
    { id: "starters", label: "Starters" },
    { id: "sides", label: "Sides" },
    { id: "mains", label: "Mains" },
    { id: "desserts", label: "Desserts" },
    { id: "specials", label: "Specials" },
    { id: "custom", label: "My Collection" },
  ];

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("custom_activities") || "[]");
      const normalized = Array.isArray(saved)
        ? saved.map((item) => ({ ...item, section: item.section || "custom" }))
        : [];
      setCustomActivities(normalized);
      if (typeof onChange === "function") onChange(normalized);
    } catch (e) {
      console.error("Failed to load custom activities", e);
    }
  }, []);

  useEffect(() => {
    function handleExternalUpdate(event) {
      const next = event?.detail;
      if (Array.isArray(next)) {
        skipSaveRef.current = true;
        setCustomActivities(next);
      }
    }

    window.addEventListener(CUSTOM_ACTIVITIES_EVENT, handleExternalUpdate);
    return () => window.removeEventListener(CUSTOM_ACTIVITIES_EVENT, handleExternalUpdate);
  }, []);

  // Save whenever customActivities changes
  useEffect(() => {
    if (skipSaveRef.current) {
      skipSaveRef.current = false;
      return;
    }
    try {
      localStorage.setItem("custom_activities", JSON.stringify(customActivities));
      if (typeof onChange === "function") onChange(customActivities);
      window.dispatchEvent(new CustomEvent(CUSTOM_ACTIVITIES_EVENT, { detail: customActivities }));
    } catch (e) {
      console.error("Failed to save custom activities", e);
    }
  }, [customActivities]);

  function addActivity() {
    if (!label.trim()) return;
    const targetSection = section || "custom";
    const newActivity = {
      id: Date.now(),
      emoji: emoji || "✨",
      label: label.trim(),
      section: sectionOptions.some((opt) => opt.id === targetSection) ? targetSection : "custom",
    };
    setCustomActivities(prev => [...prev, newActivity]);
    setLabel("");
  }

  return (
    <section className="bg-white rounded-2xl shadow p-5 border border-rose-50 mt-6">
      <h2 className="text-2xl font-semibold text-rose-500 flex items-center gap-2">
        <span>📝</span> My Activities
      </h2>
      <p className="text-sm text-rose-400 mb-3">Add your own mood boosters! They’ll appear inside the section you choose.</p>

      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center">
        <input
          type="text"
          maxLength={2}
          value={emoji}
          onChange={(e) => setEmoji(e.target.value || "✨")}
          className="w-14 text-center border rounded-lg p-2 sm:w-16"
          aria-label="Emoji"
        />
        <input
          type="text"
          placeholder="Enter activity..."
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="border rounded-lg p-2 w-full sm:flex-1"
          aria-label="Activity label"
        />
        <select
          value={section}
          onChange={(e) => setSection(e.target.value)}
          className="border rounded-lg p-2 w-full sm:w-40"
          aria-label="Activity category"
        >
          {sectionOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>{opt.label}</option>
          ))}
        </select>
        <button
          onClick={addActivity}
          className="px-4 py-2 bg-rose-500 text-white rounded-lg w-full sm:w-auto"
          aria-label="Add activity"
        >
          Add
        </button>
      </div>
    </section>
  );
}
