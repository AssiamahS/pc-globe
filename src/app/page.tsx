import Globe from "@/components/Globe";

export default function HomePage() {
  return (
    <main className="fixed inset-0 bg-[#000010]">
      <Globe />

      {/* Top-left wordmark */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 p-6">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          pc-globe
        </h1>
        <p className="mt-1 text-xs text-white/50">
          Top 49 metro areas · drag to rotate · scroll to zoom · hover a city
        </p>
      </div>

      {/* Bottom legend */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/50 px-4 py-2 backdrop-blur-md">
          <span className="text-[10px] uppercase tracking-wider text-white/60">
            Population (millions)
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
