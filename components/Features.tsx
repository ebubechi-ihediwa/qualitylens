import {
  ScanEye,
  AlertTriangle,
  BarChart3,
  Factory,
  Camera,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Line-camera inspection stations",
    body: "Compact camera hardware mounts at existing inspection points on textile, packaging, and consumer goods lines.",
  },
  {
    icon: ScanEye,
    title: "Real-time defect flagging",
    body: "Every unit is scored as it passes the station, with a confidence score attached to each detected defect.",
  },
  {
    icon: AlertTriangle,
    title: "Novel defect detection",
    body: "Anomaly detection surfaces defect types outside the trained classes, so nothing new slides through unnoticed.",
  },
  {
    icon: BarChart3,
    title: "Defect-rate analytics",
    body: "Track defect rates by shift, line, and batch to see where quality is slipping before it becomes a recall.",
  },
  {
    icon: Factory,
    title: "Multi-line fleet view",
    body: "As a factory adds inspection points, a single dashboard rolls up status across every line and station.",
  },
  {
    icon: CheckCircle2,
    title: "Root-cause breakdowns",
    body: "Defect categories are grouped by likely cause — material, machine, or process — so fixes target the source.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 ql-section-bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="ql-label mb-4">Platform Features</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            Everything a QC team needs on one line
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            From the camera at the station to the dashboard in the QC
            manager&apos;s office, QualityLens covers detection, tracking, and
            root-cause analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="ql-card p-7">
              <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-orange" />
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
