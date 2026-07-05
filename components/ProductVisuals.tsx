import { AlertTriangle, CheckCircle2, Camera, Factory } from "lucide-react";

function LineCameraMock() {
  return (
    <div className="ql-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Camera className="w-4 h-4 text-orange" /> Line Camera — Station 03
        </div>
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-orange font-bold ql-readout">
          <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" /> Live
        </span>
      </div>

      <div className="relative rounded-sm border border-white/10 bg-steel-darker aspect-video overflow-hidden mb-4">
        {/* Fabric weave texture, coded */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 10px)",
          }}
        />
        {/* Bounding box around detected defect */}
        <div className="absolute left-[38%] top-[32%] w-[26%] h-[30%] border-2 border-orange">
          <span className="absolute -top-6 left-0 bg-orange text-steel-darker text-[10px] font-bold px-1.5 py-0.5 ql-readout whitespace-nowrap">
            STITCH_DEFECT
          </span>
        </div>
        <div className="absolute bottom-2 right-2 bg-steel-darker/90 border border-orange/40 rounded-sm px-2 py-1 text-right">
          <div className="text-[9px] uppercase tracking-wider text-gray-400">Confidence</div>
          <div className="text-sm font-bold text-orange ql-readout">94.2%</div>
        </div>
        <div className="absolute top-2 left-2 text-[10px] text-blueprint ql-readout">
          BATCH #TX-4471 &middot; UNIT 0332
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400">Frame rate</span>
        <span className="text-white ql-readout">30 fps</span>
      </div>
    </div>
  );
}

function DefectRateByShiftMock() {
  const shifts = [
    { label: "Morning", value: 1.8 },
    { label: "Afternoon", value: 2.4 },
    { label: "Night", value: 4.1 },
  ];
  const max = 5;

  return (
    <div className="ql-card p-5 h-full flex flex-col">
      <div className="text-sm font-semibold text-white mb-1">Defect Rate by Shift</div>
      <div className="text-[11px] text-gray-500 mb-5">Line 2 &middot; last 7 days</div>

      <div className="flex-1 flex items-end justify-around gap-4 px-2">
        {shifts.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2 flex-1">
            <span className="text-sm font-bold text-white ql-readout">{s.value}%</span>
            <div className="w-full flex items-end h-32 bg-white/5 rounded-sm overflow-hidden">
              <div
                className={
                  s.label === "Night"
                    ? "w-full bg-orange"
                    : "w-full bg-blueprint/70"
                }
                style={{ height: `${(s.value / max) * 100}%` }}
              />
            </div>
            <span className="text-[10px] uppercase tracking-wider text-gray-500">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 text-[11px] text-gray-400">
        <AlertTriangle className="w-3.5 h-3.5 text-orange shrink-0" />
        Night shift defect rate is 2.3x morning — flagged for review
      </div>
    </div>
  );
}

function RootCauseMock() {
  const causes = [
    { label: "Thread tension drift", pct: 34 },
    { label: "Seam misalignment", pct: 27 },
    { label: "Material fold", pct: 22 },
    { label: "Unclassified / novel", pct: 17 },
  ];

  return (
    <div className="ql-card p-5 h-full">
      <div className="text-sm font-semibold text-white mb-1">Root-Cause Breakdown</div>
      <div className="text-[11px] text-gray-500 mb-5">Batch #TX-4471 &middot; 212 flagged units</div>

      <div className="flex flex-col gap-4">
        {causes.map((c) => (
          <div key={c.label}>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-gray-300">{c.label}</span>
              <span className="text-white ql-readout">{c.pct}%</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-sm overflow-hidden">
              <div
                className={c.label === "Unclassified / novel" ? "h-full bg-blueprint" : "h-full bg-orange"}
                style={{ width: `${c.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FleetStatusMock() {
  const lines = [
    { name: "Line 1 — Weaving", rate: "1.2%", ok: true },
    { name: "Line 2 — Stitching", rate: "2.9%", ok: true },
    { name: "Line 4 — Packaging Seal", rate: "5.6%", ok: false },
  ];

  return (
    <div className="ql-card p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Factory className="w-4 h-4 text-orange" /> Factory Fleet Status
        </div>
        <span className="text-[10px] uppercase tracking-wider text-blueprint font-bold ql-readout">
          3 stations online
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Units Inspected", value: "8,940" },
          { label: "Flagged Today", value: "146" },
          { label: "Avg. Confidence", value: "96.1%" },
        ].map((tile) => (
          <div key={tile.label} className="bg-white/5 rounded-sm p-3">
            <div className="text-lg font-bold text-white ql-readout">{tile.value}</div>
            <div className="text-[10px] text-gray-500">{tile.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {lines.map((line) => (
          <div
            key={line.name}
            className="flex items-center justify-between bg-white/5 rounded-sm px-3 py-2 text-xs"
          >
            <span className="text-gray-300">{line.name}</span>
            <span className="flex items-center gap-1.5 ql-readout">
              {line.rate}
              {line.ok ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-blueprint" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5 text-orange" />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductVisuals() {
  return (
    <section id="product" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="ql-label mb-4">Inside The Platform</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          What QualityLens looks like on the line
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          Previews below reflect the current UI direction with sample data
          from private beta pilot lines — not live customer footage.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <LineCameraMock />
        <DefectRateByShiftMock />
        <RootCauseMock />
        <FleetStatusMock />
      </div>
    </section>
  );
}
