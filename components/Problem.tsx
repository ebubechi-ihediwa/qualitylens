import { Eye, Users, DollarSign, PackageX } from "lucide-react";

const points = [
  {
    icon: Eye,
    title: "Manual inspection misses subtle defects",
    body: "Human inspectors fatigue over a shift. Hairline stitching flaws, faint seal gaps, and small print misalignments slip through, especially in the last hour of a run.",
  },
  {
    icon: Users,
    title: "Inconsistent between shifts and inspectors",
    body: "One inspector's 'acceptable' is another's 'reject.' Standards drift between day and night shifts, making defect rates impossible to compare or trust.",
  },
  {
    icon: DollarSign,
    title: "Expensive to staff at scale",
    body: "Adding inspection coverage means adding headcount and training, and quality still varies with attention span, not throughput.",
  },
  {
    icon: PackageX,
    title: "The result: recalls, returns, and damaged trust",
    body: "Defects that reach the customer cost far more than the ones caught on the line — in returns, rework, and buyers who don't reorder.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="ql-label mb-4">The Problem</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Visual inspection wasn&apos;t built to scale
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          Small-to-mid manufacturers — textiles, food packaging, consumer
          goods — still rely on manual visual inspection for defects. It&apos;s
          slow, inconsistent between shifts, expensive to staff, and it still
          misses the flaws that matter.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {points.map(({ icon: Icon, title, body }) => (
          <div key={title} className="ql-card p-8">
            <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center mb-5">
              <Icon className="w-5 h-5 text-orange" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
