import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — QualityLens",
  description:
    "How QualityLens collects, uses, retains, and protects line-camera imagery, defect labels, and production metadata.",
};

const sections = [
  {
    title: "1. Scope of this policy",
    body: [
      "This policy describes how QualityLens Inc. (\"QualityLens\", \"we\", \"us\") handles data collected through our AI visual quality-control inspection platform, including camera-based inspection stations installed on customer production lines, our analytics dashboard, and our marketing website.",
      "This policy is written for the manufacturers who deploy QualityLens on their lines, and for the workers and visitors who may be incidentally present in a production environment where our cameras are installed.",
    ],
  },
  {
    title: "2. What data we collect",
    body: [
      "Line-camera imagery: still frames and short image sequences captured by inspection-station cameras, framed on the product passing the inspection point on the line.",
      "Defect labels: annotations applied by a customer's QC team identifying a defect type, used to train and retrain the classification and anomaly-detection models.",
      "Production metadata: line identifier, shift, batch number, and timestamp attached to each inspection event, used to compute defect rates and root-cause breakdowns.",
      "Account and contact data: names, work email addresses, and company information submitted through our contact form or during onboarding.",
    ],
  },
  {
    title: "3. What we do not collect by design",
    body: [
      "QualityLens inspection stations are configured to frame the product on the line, not the workers around it. We do not design our cameras or models to identify, track, or evaluate individual employees.",
      "We do not collect biometric identifiers, HR records, payroll data, or any data intended to assess individual worker performance.",
      "If a camera's field of view incidentally captures a person, that footage is not used for identification or performance evaluation and is excluded from any analytics rollups.",
    ],
  },
  {
    title: "4. How we use imagery and metadata",
    body: [
      "To detect and classify visual defects on manufactured units in real time, at the inspection station.",
      "To train and periodically retrain defect-classification and anomaly-detection models as new defect types are labeled by customer QC teams.",
      "To compute defect-rate and root-cause analytics surfaced on the customer dashboard, broken down by line, shift, and batch.",
      "To operate, secure, and improve the underlying platform, including diagnosing inference or hardware issues on edge devices.",
    ],
  },
  {
    title: "5. Retention",
    body: [
      "Line-camera imagery is retained for a defined retention window agreed with each customer, sufficient to support defect review and model retraining, after which it is deleted or anonymized on a rolling schedule.",
      "Defect labels and production metadata (aggregated defect rates, not raw imagery) may be retained longer to preserve historical trend analytics, since this data does not depict individual product units in a way that requires the same retention limits as raw imagery.",
      "Customers may request earlier deletion of imagery tied to their production lines, subject to any active model-training cycle in progress.",
    ],
  },
  {
    title: "6. Where data is processed",
    body: [
      "Imagery is stored in Amazon S3 and processed through Amazon SageMaker for training and retraining. Real-time inference happens on-site, on NVIDIA Jetson edge devices deployed via AWS IoT Greengrass, so raw imagery does not need to leave the factory floor for a defect to be flagged.",
      "Defect analytics queried for the dashboard are processed through Amazon Athena. Alerting is handled through AWS Lambda.",
    ],
  },
  {
    title: "7. Sharing",
    body: [
      "We do not sell imagery, defect data, or production metadata to third parties.",
      "We share data with infrastructure providers (AWS, NVIDIA-based hardware partners) strictly to operate the platform, under contractual confidentiality obligations.",
      "We may disclose data if required by law, or to protect the rights, safety, or property of QualityLens, our customers, or the public.",
    ],
  },
  {
    title: "8. Security",
    body: [
      "Imagery in transit and at rest is encrypted. Access to customer inspection data is restricted to personnel and systems that need it to operate the platform or support a customer.",
      "Edge inference devices are managed and monitored through AWS IoT Greengrass so we can detect and respond to anomalous device behavior.",
    ],
  },
  {
    title: "9. Your rights and contact",
    body: [
      "Manufacturing customers can request details of what imagery and metadata we hold for their lines, and request deletion subject to active training obligations.",
      "For any privacy question, contact us at hello@qualitylens.ai.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="py-20 px-6 max-w-3xl mx-auto">
      <p className="ql-label mb-4">Legal</p>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Privacy Policy</h1>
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
