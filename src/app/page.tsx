"use client";

import { useMemo, useState } from "react";
import Globe from "@/components/Globe";
import {
  type City,
  type Continent,
  cities as allCities,
  popColor,
  SOURCE_ATTRIBUTION,
} from "@/data/cities";

const CONTINENTS: ("All" | Continent)[] = [
  "All",
  "Asia",
  "Europe",
  "Africa",
  "N. America",
  "S. America",
  "Oceania",
];

export default function HomePage() {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [sunAngle, setSunAngle] = useState(Math.PI * 0.25);
  const [brightness, setBrightness] = useState(0);
  const [filter, setFilter] = useState<"All" | Continent>("All");
  const [flyTo, setFlyTo] = useState<City | null>(null);

  // Filtered list — drives both the markers and the ranked list
  const visible = useMemo(
    () =>
      filter === "All"
        ? allCities
        : allCities.filter((c) => c.continent === filter),
    [filter],
  );

  // Stats derived from the filtered set
  const stats = useMemo(() => {
    const totalPop = visible.reduce((sum, c) => sum + c.pop, 0);
    const sorted = [...visible].sort((a, b) => b.pop - a.pop);
    return {
      count: visible.length,
      totalPop,
      avg: visible.length > 0 ? totalPop / visible.length : 0,
      biggest: sorted[0],
      ranked: sorted.slice(0, 10),
    };
  }, [visible]);

  return (
    <main className="fixed inset-0 bg-[#000010] text-white">
      <Globe
        cities={visible}
        paused={paused}
        speed={speed}
        sunAngle={sunAngle}
        brightness={brightness}
        flyTo={flyTo}
        onFlyComplete={() => setFlyTo(null)}
      />

      {/* ─────────── Top header bar ─────────── */}
      <header className="pointer-events-none absolute top-0 left-0 right-0 px-6 pt-5 pb-3">
        <div className="flex items-baseline justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              pc-globe
            </h1>
            <p className="mt-0.5 text-[11px] text-white/45">
              Top metro areas worldwide · interactive 3D
            </p>
          </div>

          {/* Top stats strip — LocalInsights style */}
          <div className="hidden md:flex items-center gap-6 pointer-events-auto">
            <Stat label="Cities" value={stats.count.toString()} />
            <Stat label="Population" value={`${stats.totalPop.toFixed(0)}M`} />
            <Stat label="Avg metro" value={`${stats.avg.toFixed(1)}M`} />
            {stats.biggest && (
              <Stat label="Biggest" value={stats.biggest.name} />
            )}
          </div>
        </div>

        {/* Filter pills */}
        <div className="mt-3 pointer-events-auto inline-flex flex-wrap gap-1.5">
          {CONTINENTS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                filter === c
                  ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      {/* ─────────── Right side: ranked list ─────────── */}
      <aside className="absolute top-24 right-6 w-72 pointer-events-auto">
        <div className="rounded-xl border border-white/10 bg-black/55 backdrop-blur-md">
          <div className="flex items-baseline justify-between border-b border-white/10 px-4 py-3">
            <span className="text-[10px] uppercase tracking-wider text-white/50">
              Ranked by population
            </span>
            <span className="text-[10px] text-white/40">{filter}</span>
          </div>
          <ol className="divide-y divide-white/5">
            {stats.ranked.map((c, i) => (
              <li key={`${c.name}-${c.country}`}>
                <button
                  type="button"
                  onClick={() => setFlyTo(c)}
                  className="group flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="w-5 text-[11px] tabular-nums text-white/40">
                    {i + 1}
                  </span>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      background: popColor(c.pop),
                      boxShadow: `0 0 6px ${popColor(c.pop)}80`,
                    }}
                  />
                  <span className="flex-1 truncate text-[12px] font-medium">
                    {c.name}
                  </span>
                  <span className="text-[11px] tabular-nums text-white/55">
                    {c.pop.toFixed(1)}M
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </aside>

      {/* ─────────── Bottom-left controls ─────────── */}
      <div className="absolute bottom-6 left-6 pointer-events-auto">
        <div className="rounded-xl border border-white/10 bg-black/55 p-3 backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-wider text-white/50 mb-2">
            Controls
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 transition-colors"
              aria-label={paused ? "Play" : "Pause"}
            >
              {paused ? "▶" : "⏸"}
            </button>
            <span className="text-[11px] text-white/55 w-10">
              {paused ? "paused" : `${speed.toFixed(1)}×`}
            </span>
          </div>

          <Slider
            id="speed-slider"
            label="Rotation speed"
            min={0}
            max={3}
            step={0.1}
            value={speed}
            onChange={setSpeed}
            accent="accent-cyan-400"
          />
          <Slider
            id="sun-slider"
            label="Sun position"
            min={0}
            max={Math.PI * 2}
            step={0.05}
            value={sunAngle}
            onChange={setSunAngle}
            accent="accent-amber-300"
          />
          <div className="mt-2 flex items-center justify-between">
            <label
              htmlFor="brightness-slider"
              className="block text-[10px] uppercase tracking-wider text-white/50"
            >
              Brightness
            </label>
            <button
              type="button"
              onClick={() => setBrightness(brightness > 0.05 ? 0 : 1)}
              className="text-[10px] uppercase tracking-wider text-white/40 hover:text-white/80 transition-colors"
            >
              {brightness > 0.05 ? "→ realistic" : "→ studio"}
            </button>
          </div>
          <input
            id="brightness-slider"
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={brightness}
            onChange={(e) => setBrightness(Number.parseFloat(e.target.value))}
            className="w-44 accent-yellow-200 mt-1"
          />
        </div>
      </div>

      {/* ─────────── Bottom-center legend + source ─────────── */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/55 px-4 py-2 backdrop-blur-md">
          <span className="text-[10px] uppercase tracking-wider text-white/60">
            Population (M)
          </span>
          <div className="flex items-center gap-1.5">
            <Swatch color="#3b82f6" label="<5" />
            <Swatch color="#06b6d4" label="<10" />
            <Swatch color="#10b981" label="<15" />
            <Swatch color="#facc15" label="<20" />
            <Swatch color="#f97316" label="<30" />
            <Swatch color="#ef4444" label="30+" />
          </div>
        </div>
        <p className="text-[10px] text-white/30">
          Source: {SOURCE_ATTRIBUTION}
        </p>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-end">
      <span className="text-[9px] uppercase tracking-wider text-white/45">
        {label}
      </span>
      <span className="text-lg font-semibold tabular-nums">{value}</span>
    </div>
  );
}

function Slider({
  id,
  label,
  min,
  max,
  step,
  value,
  onChange,
  accent,
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  accent: string;
}) {
  return (
    <div className="mt-2">
      <label
        htmlFor={id}
        className="block text-[10px] uppercase tracking-wider text-white/50 mb-1"
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number.parseFloat(e.target.value))}
        className={`w-44 ${accent}`}
      />
    </div>
  );
}

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ background: color, boxShadow: `0 0 6px ${color}80` }}
      />
      <span className="text-[10px] text-white/70">{label}</span>
    </div>
  );
}
