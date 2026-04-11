"use client";

import { useMemo, useState } from "react";
import Globe from "@/components/Globe";
import { cities } from "@/data/cities";

export default function HomePage() {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [sunAngle, setSunAngle] = useState(Math.PI * 0.25);
  const [brightness, setBrightness] = useState(0);

  // Live stats derived from the cities dataset
  const stats = useMemo(() => {
    const totalPop = cities.reduce((sum, c) => sum + c.pop, 0);
    const sorted = [...cities].sort((a, b) => b.pop - a.pop);
    const biggest = sorted[0];
    const smallest = sorted[sorted.length - 1];
    const continents = new Set(
      cities.map((c) => continentFor(c.country)),
    ).size;
    return {
      count: cities.length,
      totalPop,
      avg: totalPop / cities.length,
      biggest,
      smallest,
      continents,
    };
  }, []);

  return (
    <main className="fixed inset-0 bg-[#000010]">
      <Globe
        paused={paused}
        speed={speed}
        sunAngle={sunAngle}
        brightness={brightness}
      />

      {/* Top-left: title + stats */}
      <div className="absolute top-0 left-0 p-6 pointer-events-none">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          pc-globe
        </h1>
        <p className="mt-1 text-xs text-white/50">
          Top {stats.count} metro areas · drag · scroll to zoom · hover a city
        </p>

        {/* Stats card */}
        <div className="mt-4 inline-block rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-md pointer-events-auto">
          <div className="text-[10px] uppercase tracking-wider text-white/50 mb-2">
            Stats
          </div>
          <StatRow label="Cities tracked" value={stats.count.toString()} />
          <StatRow
            label="Total population"
            value={`${stats.totalPop.toFixed(0)}M`}
          />
          <StatRow
            label="Average metro"
            value={`${stats.avg.toFixed(1)}M`}
          />
          <StatRow
            label="Biggest"
            value={`${stats.biggest.name} (${stats.biggest.pop.toFixed(1)}M)`}
          />
          <StatRow
            label="Continents"
            value={stats.continents.toString()}
          />
        </div>
      </div>

      {/* Top-right: controls */}
      <div className="absolute top-6 right-6 pointer-events-auto">
        <div className="rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-wider text-white/50 mb-2">
            Controls
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15 transition-colors"
              aria-label={paused ? "Play" : "Pause"}
            >
              {paused ? "▶" : "⏸"}
            </button>
            <span className="text-[11px] text-white/60 w-12">
              {paused ? "paused" : `${speed.toFixed(1)}×`}
            </span>
          </div>

          <div className="mt-3">
            <label
              htmlFor="speed-slider"
              className="block text-[10px] uppercase tracking-wider text-white/50 mb-1"
            >
              Rotation speed
            </label>
            <input
              id="speed-slider"
              type="range"
              min={0}
              max={3}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number.parseFloat(e.target.value))}
              className="w-40 accent-cyan-400"
            />
          </div>

          <div className="mt-3">
            <label
              htmlFor="sun-slider"
              className="block text-[10px] uppercase tracking-wider text-white/50 mb-1"
            >
              Sun position
            </label>
            <input
              id="sun-slider"
              type="range"
              min={0}
              max={Math.PI * 2}
              step={0.05}
              value={sunAngle}
              onChange={(e) => setSunAngle(Number.parseFloat(e.target.value))}
              className="w-40 accent-amber-300"
            />
          </div>

          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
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
              onChange={(e) =>
                setBrightness(Number.parseFloat(e.target.value))
              }
              className="w-40 accent-yellow-200"
            />
          </div>
        </div>
      </div>

      {/* Bottom legend */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/50 px-4 py-2 backdrop-blur-md">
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
      </div>
    </main>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-xs">
      <span className="text-white/50">{label}</span>
      <span className="text-white font-medium">{value}</span>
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

/**
 * Crude country → continent map. Good enough for the stats panel; not
 * a substitute for a real geo library.
 */
function continentFor(country: string): string {
  const asia = new Set([
    "Japan", "China", "India", "Bangladesh", "Indonesia", "Pakistan",
    "Vietnam", "Philippines", "Iran", "Iraq", "South Korea", "Thailand",
    "Saudi Arabia", "UAE", "Singapore", "Turkey",
  ]);
  const africa = new Set([
    "Egypt", "Nigeria", "DR Congo", "Kenya", "Ethiopia", "South Africa",
  ]);
  const europe = new Set([
    "Russia", "Germany", "UK", "France", "Italy", "Spain", "Netherlands",
  ]);
  const namerica = new Set(["USA", "Canada", "Mexico"]);
  const samerica = new Set([
    "Brazil", "Argentina", "Colombia", "Peru", "Chile",
  ]);
  const oceania = new Set(["Australia", "New Zealand"]);
  if (asia.has(country)) return "Asia";
  if (africa.has(country)) return "Africa";
  if (europe.has(country)) return "Europe";
  if (namerica.has(country)) return "N. America";
  if (samerica.has(country)) return "S. America";
  if (oceania.has(country)) return "Oceania";
  return "Other";
}
