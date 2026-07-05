"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="ql-card p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-orange mx-auto mb-4" />
        <div className="text-lg font-semibold text-white mb-2">Request received</div>
        <p className="text-sm text-gray-400">
          We&apos;ll get back to you within one business day. For anything
          urgent, email{" "}
          <a href="mailto:hello@qualitylens.ai" className="text-orange hover:underline">
            hello@qualitylens.ai
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className="ql-card p-8 grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-xs text-gray-500 mb-2 block">Full name</label>
          <input
            required
            type="text"
            className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-orange/50"
            placeholder="Jane Okafor"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-2 block">Work email</label>
          <input
            required
            type="email"
            className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-orange/50"
            placeholder="jane@factory.com"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-gray-500 mb-2 block">Company</label>
        <input
          type="text"
          className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-orange/50"
          placeholder="Factory Ltd"
        />
      </div>

      <div>
        <label className="text-xs text-gray-500 mb-2 block">What are you looking for?</label>
        <select className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-orange/50">
          <option>Request a demo</option>
          <option>Join the private beta</option>
          <option>Enterprise / multi-line pricing</option>
          <option>Trust &amp; compliance questions</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-gray-500 mb-2 block">Message</label>
        <textarea
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-orange/50"
          placeholder="Tell us about your line, product, and the defects you're trying to catch."
        />
      </div>

      <button type="submit" className="ql-btn-primary px-6 py-3 text-sm w-full sm:w-fit">
        Send Request
      </button>
    </form>
  );
}
