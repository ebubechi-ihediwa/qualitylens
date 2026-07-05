import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — QualityLens",
  description:
    "Terms governing use of the QualityLens AI visual quality-control inspection platform, hardware stations, and dashboard.",
};

const sections = [
  {
    title: "1. Agreement to terms",
    body: [
      "These Terms of Service govern access to and use of the QualityLens platform, including inspection-station hardware, edge software, the analytics dashboard, and related services (together, the \"Service\"), provided by QualityLens Inc. (\"QualityLens\", \"we\").",
      "By installing QualityLens hardware on a production line or accessing the dashboard, your organization (\"Customer\") agrees to these terms.",
    ],
  },
  {
    title: "2. The Service",
    body: [
      "QualityLens provides camera-based AI inspection stations that flag defective units on a production line in real time, and a dashboard that tracks defect rates and root-cause trends by shift, line, and batch.",
      "The Service is offered as a per-inspection-station hardware-plus-SaaS bundle, with enterprise contracts available for factories operating multiple lines.",
      "QualityLens is currently in private beta. Beta features, defect-detection accuracy, and available defect classes may change as the platform develops.",
    ],
  },
  {
    title: "3. Beta status and accuracy limits",
    body: [
      "As a beta product, QualityLens does not guarantee a specific defect-detection accuracy rate, and false positives or false negatives may occur, particularly for defect types not yet represented in training data.",
      "QualityLens is a decision-support and inspection-augmentation tool. Customer retains responsibility for final quality-control decisions and for maintaining any manual inspection processes it deems necessary alongside the Service.",
    ],
  },
  {
    title: "4. Customer responsibilities",
    body: [
      "Customer is responsible for providing accurate defect labels and production metadata used to train and retrain models for its lines.",
      "Customer is responsible for installing and positioning camera hardware per QualityLens guidance, and for notifying workers at the facility that inspection cameras are in operation, consistent with local labor and workplace-notice requirements.",
      "Customer will not repurpose QualityLens hardware or footage for individual worker monitoring or performance evaluation; doing so is outside the scope of the Service and this agreement.",
    ],
  },
  {
    title: "5. Data ownership",
    body: [
      "Customer retains ownership of its line-camera imagery, defect labels, and production metadata.",
      "QualityLens may use de-identified, aggregated defect data across customers to improve general-purpose defect-classification and anomaly-detection models, unless a Customer's enterprise contract specifies otherwise.",
    ],
  },
  {
    title: "6. Hardware",
    body: [
      "Inspection-station hardware (including edge inference devices) remains QualityLens property unless a purchase agreement states otherwise, and must be returned or decommissioned per the applicable order form upon contract termination.",
      "Customer is responsible for providing adequate power, network connectivity, and physical security for installed hardware.",
    ],
  },
  {
    title: "7. Fees and payment",
    body: [
      "Fees are billed per inspection station and per the SaaS subscription tier specified in the order form, plus any applicable enterprise multi-line contract terms.",
      "Late payment may result in suspension of dashboard access; on-line edge inference may continue to operate locally during a billing dispute, subject to the order form.",
    ],
  },
  {
    title: "8. Termination",
    body: [
      "Either party may terminate the Service per the notice period in the applicable order form. Upon termination, QualityLens will provide Customer a reasonable window to export defect analytics data before deletion.",
    ],
  },
  {
    title: "9. Limitation of liability",
    body: [
      "To the extent permitted by law, QualityLens is not liable for indirect, incidental, or consequential damages arising from use of the Service, including damages related to undetected defects, false flags, or reliance on beta features.",
    ],
  },
  {
    title: "10. Contact",
    body: [
      "Questions about these terms can be sent to hello@qualitylens.ai.",
    ],
  },
];

export default function TermsPage() {
  return (
    <section className="py-20 px-6 max-w-3xl mx-auto">
      <p className="ql-label mb-4">Legal</p>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-12">Last updated: July 2026</p>

      <div className="flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-lg font-semibold text-white mb-3">{s.title}</h2>
            <div className="flex flex-col gap-3">
              {s.body.map((p, i) => (
                <p key={i} className="text-sm text-gray-400 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
