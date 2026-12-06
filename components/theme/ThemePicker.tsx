"use client";

import { useEffect, useState } from "react";

const PALETTES = [
  { id: "honey", label: "Honey", colors: ["#92400e", "#d97706", "#fcd34d"] },
  { id: "ocean", label: "Ocean", colors: ["#1e3a8a", "#7c3aed", "#06b6d4"] },
  { id: "forest", label: "Forest", colors: ["#145a32", "#059669", "#84cc16"] },
  { id: "sunset", label: "Sunset", colors: ["#c2410c", "#db2777", "#fb923c"] },
  { id: "midnight", label: "Midnight", colors: ["#1e1b4b", "#a855f7", "#f472b6"] },
  { id: "rose", label: "Rose", colors: ["#881337", "#e11d48", "#fda4af"] },
  { id: "mint", label: "Mint", colors: ["#0f766e", "#0d9488", "#6ee7b7"] },
  { id: "golden", label: "Golden", colors: ["#78350f", "#b45309", "#facc15"] },
  { id: "galaxy", label: "Galaxy", colors: ["#4c1d95", "#7e22ce", "#facc15"] },
  { id: "cream", label: "Cream", colors: ["#5c401e", "#b47838", "#d97706"] },
  { id: "latte", label: "Latte", colors: ["#6f4e37", "#a67c52", "#c9a27a"] },
  { id: "vanilla", label: "Vanilla", colors: ["#785a28", "#c8a05a", "#e6be6e"] },
  { id: "sand", label: "Sand", colors: ["#786446", "#bea06e", "#a0825a"] },
  { id: "honey", label: "Honey", colors: ["#925c0e", "#d9961e", "#facc15"] },
  { id: "peach", label: "Peach cream", colors: ["#9a4834", "#ea8060", "#fbb696"] },
  { id: "sage", label: "Sage cream", colors: ["#4d6042", "#849e6e", "#bacda0"] },
  { id: "oat", label: "Oat", colors: ["#544a3e", "#968269", "#c4aa82"] },
  { id: "almond", label: "Almond", colors: ["#6e5642", "#aa8260", "#d8b084"] },
  { id: "mocha", label: "Mocha cream", colors: ["#4a3224", "#8b5e3c", "#c4824c"] },
  { id: "blush", label: "Blush cream", colors: ["#824650", "#c87878", "#f0aaaa"] },
];

export default function ThemePicker() {
  const [current, setCurrent] = useState("honey");

  useEffect(() => {
    setCurrent(localStorage.getItem("palette") ?? "honey");
  }, []);

  function choose(id: string) {
    setCurrent(id);
    localStorage.setItem("palette", id);
    document.documentElement.setAttribute("data-theme", id);
  }

  return (
    <div role="group" aria-label="Colour theme" className="flex flex-wrap items-center gap-2">
      {PALETTES.map((palette) => (
        <button
          key={palette.id}
          onClick={() => choose(palette.id)}
          title={`${palette.label} theme`}
          aria-label={`${palette.label} theme`}
          aria-pressed={current === palette.id}
          className={`h-6 w-6 rounded-full transition hover:scale-110 ${
            current === palette.id ? "ring-2 ring-offset-2 ring-accent ring-offset-white dark:ring-offset-navy" : ""
          }`}
          style={{ background: `linear-gradient(135deg, ${palette.colors[0]}, ${palette.colors[1]}, ${palette.colors[2]})` }}
        />
      ))}
    </div>
  );
}
