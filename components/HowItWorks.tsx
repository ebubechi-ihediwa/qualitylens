import { Camera, ScanEye, LineChart, Settings2 } from "lucide-react";

const steps = [
  {
    icon: Camera,
    title: "Mount the camera station",
    body: "A QualityLens camera station is installed at an existing inspection point on the line — no rebuild required.",
  },
  {
    icon: ScanEye,
    title: "Calibrate on your product",
    body: "The model is trained on your line's product, defect types, and QC team's labels during a short setup period.",
  },
  {
    icon: LineChart,
    title: "Inspect at line speed",
    body: "Units are scored in real time as they pass the camera, with defects flagged and logged instantly on the edge device.",
  },
  {
    icon: Settings2,
    title: "Review, retrain, improve",
    body: "QC teams review flags, label new defect types, and the model retrains — so accuracy improves the longer it runs.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="ql-label mb-4">How It Works</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          From install to inspection in four steps
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map(({ icon: Icon, title, body }, i) => (
          <div key={title} className="relative">
            <div className="ql-card p-6 h-full">
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-orange" />
                </div>
                <span className="text-xs font-bold text-blueprint ql-readout">
                  STEP {i + 1}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-2.5 w-5 h-px bg-blueprint/30" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
