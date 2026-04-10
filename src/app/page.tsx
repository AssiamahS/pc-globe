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
          3D Earth · Three.js · React Three Fiber
        </p>
      </div>

      {/* Bottom-right hint */}
      <div className="pointer-events-none absolute bottom-6 right-6 text-right text-[11px] text-white/40">
        <div>drag to rotate</div>
        <div>scroll to zoom</div>
      </div>
    </main>
  );
}
