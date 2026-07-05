import { Brain, Sparkles, Zap, Database } from "lucide-react";

const capabilities = [
  {
    icon: Brain,
    title: "CNN-based defect classification",
    body: "Convolutional neural networks trained per product line and defect type — a textile seam model is not the same model as a packaging seal model.",
  },
  {
    icon: Sparkles,
    title: "Anomaly detection for novel defects",
    body: "Beyond known defect classes, an anomaly-detection layer flags visual patterns that don't match 'normal' — catching defect types that weren't in the original training set.",
  },
  {
    icon: Zap,
    title: "Real-time edge inference",
    body: "Inference runs directly on the line, not dependent on a cloud round-trip. Flags happen at line speed, not on a delay.",
  },
];

const dataSources = [
  "Line-camera imagery captured at each inspection station",
  "Defect labels supplied by QC teams during setup and retraining",
  "Production metadata — line, shift, and batch number — attached to every inspection event",
];

export default function AITechnology() {
  return (
    <section id="technology" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="ql-label mb-4">AI Technology</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Purpose-built vision models for the factory floor
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          QualityLens combines trained classification models with anomaly
          detection and edge inference, so the system catches both the
          defects it knows and the ones it hasn&apos;t seen yet.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        {capabilities.map(({ icon: Icon, title, body }) => (
          <div key={title} className="ql-card p-8">
            <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center mb-5">
              <Icon className="w-5 h-5 text-orange" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <div className="ql-card p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-sm bg-blueprint/10 border border-blueprint/30 flex items-center justify-center">
            <Database className="w-5 h-5 text-blueprint" />
          </div>
          <h3 className="text-lg font-semibold text-white">What trains the model</h3>
        </div>
        <ul className="grid sm:grid-cols-3 gap-4">
          {dataSources.map((item) => (
            <li key={item} className="text-sm text-gray-400 leading-relaxed flex gap-2">
              <span className="text-orange mt-1">&bull;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
