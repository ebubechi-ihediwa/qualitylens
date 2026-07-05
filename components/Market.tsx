import { Shirt, Package, ShoppingBag, MapPin } from "lucide-react";

const segments = [
  {
    icon: Shirt,
    title: "Textile manufacturers",
    body: "Stitching, seam, and weave defects across garment and fabric production lines.",
  },
  {
    icon: Package,
    title: "Food packaging plants",
    body: "Seal integrity, fill-level, and label placement checks on high-speed packaging lines.",
  },
  {
    icon: ShoppingBag,
    title: "Consumer goods producers",
    body: "Print alignment, surface finish, and assembly defects on consumer product lines.",
  },
];

const markets = ["Nigeria", "Egypt", "South Africa"];

export default function Market() {
  return (
    <section id="market" className="py-24 px-6 ql-section-bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="ql-label mb-4">Market</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            Built for small-to-mid manufacturers, launching across Africa
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            QualityLens targets manufacturers running one to a handful of
            production lines, priced and sized for factories that can&apos;t
            justify enterprise machine-vision budgets.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {segments.map(({ icon: Icon, title, body }) => (
            <div key={title} className="ql-card p-7">
              <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-orange" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div className="ql-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-sm bg-blueprint/10 border border-blueprint/30 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-blueprint" />
            </div>
            <div>
              <div className="text-lg font-semibold text-white">Launch markets</div>
              <div className="text-sm text-gray-400">
                A per-inspection-station hardware-plus-SaaS bundle, with
                enterprise contracts for multi-line factories.
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {markets.map((m) => (
              <span
                key={m}
                className="text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-sm px-4 py-2"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
