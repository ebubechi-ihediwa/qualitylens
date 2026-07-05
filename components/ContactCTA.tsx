import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section id="contact-cta" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="ql-card ql-section-bg rounded-md p-12 md:p-16 text-center border-orange/30">
        <p className="ql-label mb-4 justify-center">Get Started</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 text-white leading-tight">
          Ready to catch the next defect before it ships?
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Join the QualityLens private beta and instrument your first line
          with AI inspection built for stitching, sealing, and print
          defects.
        </p>
        <Link href="/contact" className="ql-btn-primary px-8 py-3.5 text-base">
          Request a Demo <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
