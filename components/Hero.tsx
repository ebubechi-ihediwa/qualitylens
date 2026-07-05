import Link from "next/link";
import { Play, Camera, ScanEye, BarChart3 } from "lucide-react";

const heroCards = [
  { icon: Camera, label: "Line-Camera Capture", tag: "Live" },
  { icon: ScanEye, label: "Real-Time Defect Flag", tag: "Live" },
  { icon: BarChart3, label: "Root-Cause Dashboard", tag: "Beta" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen ql-section-bg flex flex-col items-center justify-center pt-20 pb-32 md:pb-40 overflow-hidden text-center">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <p className="ql-label mb-6 justify-center">Private Beta &middot; Line-Ready AI Inspection</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.1] text-white tracking-tight mb-8">
          Catch the defect
          <br />
          before it ships.
        </h1>
        <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
          QualityLens is an AI visual quality-control inspection platform for
          small-to-mid manufacturers. Camera-based AI stations flag stitching
          flaws, seal defects, and print misalignment in real time — right on
          the line, not after the recall.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/contact" className="ql-btn-primary px-8 py-3.5 text-base">
            Request a Demo
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-3 text-white hover:text-orange transition-colors group"
          >
            <span className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center group-hover:border-orange transition-colors">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </span>
            <span className="font-medium">How It Works</span>
          </a>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 mt-16">
        <div className="grid sm:grid-cols-3 gap-4">
          {heroCards.map(({ icon: Icon, label, tag }) => (
            <div
              key={label}
              className="ql-card rounded-md p-5 flex items-center gap-4 text-left bg-steel-darker/70"
            >
              <div className="w-10 h-10 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-orange" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{label}</div>
                <div className="text-[10px] uppercase tracking-wider text-blueprint font-medium ql-readout">
                  {tag}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
