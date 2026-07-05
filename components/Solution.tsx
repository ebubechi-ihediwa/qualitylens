import { Camera, ScanEye, BarChart3, Wrench } from "lucide-react";

const steps = [
  {
    icon: Camera,
    title: "Install cameras on the line",
    body: "Compact camera stations mount directly at existing inspection points — no line redesign required.",
  },
  {
    icon: ScanEye,
    title: "Flag defects in real time",
    body: "Stitching flaws, packaging seal defects, and print misalignment are detected and flagged as units pass the station.",
  },
  {
    icon: BarChart3,
    title: "Track trends per shift, line, and batch",
    body: "A dashboard rolls up defect rates so managers see patterns, not just single rejects.",
  },
  {
    icon: Wrench,
    title: "Fix the process, not just the symptom",
    body: "Root-cause views point to the machine, material, or shift behind a defect spike, so teams fix what's actually broken.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="py-24 px-6 ql-section-bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="ql-label mb-4">The Solution</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            AI inspection stations that live on the line
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            QualityLens installs camera-based AI inspection stations directly
            on the production line. Defective units are flagged the instant
            they pass the camera, and every flag rolls up into a dashboard
            that tracks defect rates and root causes per shift, line, and
            batch.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="ql-card p-6 relative">
              <span className="absolute top-4 right-5 text-3xl font-bold text-white/5 ql-readout">
                0{i + 1}
              </span>
              <div className="w-11 h-11 rounded-sm bg-blueprint/10 border border-blueprint/30 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-blueprint" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
