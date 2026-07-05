import type { Metadata } from "next";
import { Mail, Clock } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — QualityLens",
  description:
    "Request a demo, join the private beta, or talk to QualityLens about AI visual quality-control inspection for your production line.",
};

export default function ContactPage() {
  return (
    <>
      <section className="ql-section-bg py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="ql-label mb-4 justify-center">Contact</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            Request a demo
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            Tell us about your line and product, and we&apos;ll show you
            QualityLens running on real defect imagery.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div className="flex flex-col gap-5">
          <div className="ql-card p-6">
            <Mail className="w-5 h-5 text-orange mb-3" />
            <div className="text-sm font-semibold text-white mb-1">Email us directly</div>
            <a href="mailto:hello@qualitylens.ai" className="text-sm text-gray-400 hover:text-white">
              hello@qualitylens.ai
            </a>
          </div>
          <div className="ql-card p-6">
            <Clock className="w-5 h-5 text-orange mb-3" />
            <div className="text-sm font-semibold text-white mb-1">Response time</div>
            <p className="text-sm text-gray-400">Within one business day, Lagos time (WAT).</p>
          </div>
        </div>
      </section>
    </>
  );
}
