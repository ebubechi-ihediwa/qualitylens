import { Factory, ScanEye, Beaker } from "lucide-react";

const stats = [
  { icon: Factory, value: "3", label: "Pilot production lines instrumented" },
  { icon: ScanEye, value: "1,400+", label: "Defects caught in private beta" },
  { icon: Beaker, value: "1", label: "Single-line defect detection live in beta" },
];

export default function Traction() {
  return (
    <section id="traction" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="ql-label mb-4">Traction</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Early stage, honestly labeled
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          QualityLens is in private beta. We&apos;re running on a small number
          of pilot lines with early manufacturing partners, refining the
          model and the dashboard before we scale up.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="ql-card p-8 text-center">
            <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center mx-auto mb-5">
              <Icon className="w-5 h-5 text-orange" />
            </div>
            <div className="text-3xl font-bold text-white mb-2 ql-readout">{value}</div>
            <div className="text-sm text-gray-400">{label}</div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-gray-500 mt-8">
        Private beta &middot; figures reflect pilot-line activity to date, not
        enterprise-scale deployment.
      </p>
    </section>
  );
}
