import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/#team", label: "Team" },
      { href: "/#trust", label: "Trust & Compliance" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Product",
    links: [
      { href: "/#product", label: "Product Visuals" },
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How It Works" },
    ],
  },
  {
    title: "Technology",
    links: [
      { href: "/#technology", label: "AI Technology" },
      { href: "/#infrastructure", label: "Infrastructure" },
      { href: "/#roadmap", label: "Roadmap" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-steel-darker px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-gray-400 mt-4 max-w-xs leading-relaxed">
              Catch the defect before it ships. AI visual quality-control
              inspection for small-to-mid manufacturers across Africa.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-white mb-4">{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; 2026 QualityLens Inc. All rights reserved.</p>
          <p className="ql-readout">hello@qualitylens.ai</p>
        </div>
      </div>
    </footer>
  );
}
