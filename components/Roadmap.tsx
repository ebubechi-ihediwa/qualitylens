const phases = [
  {
    phase: "Phase 1",
    title: "Single-line defect detection",
    body: "Camera-based detection live on one line per pilot factory.",
    status: "Live",
  },
  {
    phase: "Phase 2",
    title: "Multi-defect-type classification",
    body: "Expanding trained classes to cover more defect categories per product line.",
    status: "In progress",
  },
  {
    phase: "Phase 3",
    title: "Root-cause analytics dashboard",
    body: "Defect trends grouped by likely cause across shift, batch, and machine.",
    status: "In progress",
  },
  {
    phase: "Phase 4",
    title: "Multi-line fleet management",
    body: "A single dashboard view across every inspection point in a factory.",
    status: "Planned",
  },
  {
    phase: "Phase 5",
    title: "Predictive quality trend forecasting",
    body: "Forecasting defect-rate trends before they cross a threshold.",
    status: "Planned",
  },
  {
    phase: "Phase 6",
    title: "Regional expansion across Africa",
    body: "Scaling beyond Nigeria, Egypt, and South Africa to new manufacturing hubs.",
    status: "Planned",
  },
];

const statusStyle: Record<string, string> = {
  Live: "text-orange border-orange/40 bg-orange/10",
  "In progress": "text-blueprint border-blueprint/40 bg-blueprint/10",
  Planned: "text-gray-400 border-white/15 bg-white/5",
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 px-6 ql-section-bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="ql-label mb-4">Roadmap</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            Six phases from single line to regional scale
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {phases.map((p) => (
            <div key={p.phase} className="ql-card p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-blueprint ql-readout uppercase tracking-wider">
                  {p.phase}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider border rounded-sm px-2 py-1 ${statusStyle[p.status]}`}
                >
                  {p.status}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
