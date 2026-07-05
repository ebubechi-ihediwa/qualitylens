import { ShieldCheck, Timer, EyeOff } from "lucide-react";

const points = [
  {
    icon: EyeOff,
    title: "Not worker surveillance",
    body: "Line cameras are aimed at the product on the belt, not at workers. Footage is used to detect defects and improve the production process — not to monitor or score employee performance.",
  },
  {
    icon: Timer,
    title: "Limited footage retention",
    body: "Imagery is retained only as long as needed for model training, retraining, and defect review, then aged out on a defined retention schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Operational data, not personal data",
    body: "The data QualityLens processes — product imagery, defect labels, line/shift/batch metadata — is operational and product-focused, not personal data about the people on the line.",
  },
];

export default function TrustCompliance() {
  return (
    <section id="trust" className="py-24 px-6 ql-section-bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="ql-label mb-4">Trust &amp; Compliance</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            Built to inspect product, not people
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            QualityLens cameras are positioned and configured to look at the
            product passing an inspection point. We designed the platform
            around that boundary deliberately.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {points.map(({ icon: Icon, title, body }) => (
            <div key={title} className="ql-card p-7">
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
