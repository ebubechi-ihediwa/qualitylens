import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Ada Nwosu",
    role: "Co-Founder & Head of Computer Vision",
    bio: "Built defect-detection models for automotive parts inspection before turning to textiles and packaging QA in West Africa.",
  },
  {
    name: "Tomiwa Adeyemi",
    role: "Co-Founder & CEO",
    bio: "Spent seven years running production lines at a Lagos textile mill before starting QualityLens to fix the inspection bottleneck from the inside.",
  },
  {
    name: "Sarah Mensah",
    role: "Head of Product & Quality",
    bio: "Former QA lead at a food packaging plant in Accra, now designs the dashboards inspectors actually want to use.",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="ql-label mb-4">Team</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
          Built by people who've stood on the line
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          The founding team pairs computer-vision engineering with hands-on
          manufacturing and quality-assurance experience.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {team.map((member) => (
          <div key={member.name} className="ql-card p-7">
            <div className="w-14 h-14 rounded-sm bg-steel-darker border border-orange/30 flex items-center justify-center mb-5 text-lg font-bold text-orange ql-readout">
              {member.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <h3 className="text-base font-semibold text-white mb-1">{member.name}</h3>
            <div className="text-xs text-blueprint mb-3">{member.role}</div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">{member.bio}</p>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
