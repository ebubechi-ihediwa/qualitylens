import { Cloud, Cpu } from "lucide-react";

const aws = [
  "Amazon S3 for line-camera imagery storage",
  "Amazon SageMaker for model training and retraining as new defect types are labeled",
  "AWS IoT Greengrass to manage edge inference deployment out on the line",
  "AWS Lambda for real-time defect alerting",
  "Amazon Athena for querying defect analytics data behind the dashboard",
];

const nvidia = [
  "NVIDIA Jetson as the on-line edge inference box running at the camera",
  "TensorRT to optimize real-time inference speed on the edge device",
  "NVIDIA DeepStream for multi-camera line analytics as a factory adds inspection points",
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-24 px-6 ql-section-bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="ql-label mb-4">Technology &amp; Infrastructure</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white leading-tight">
            Built on cloud and edge GPU infrastructure that scales
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Training and analytics run in the cloud. Inference runs on the
            line, on GPU hardware that doesn&apos;t wait on a network round-trip.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="ql-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-sm bg-orange/10 border border-orange/30 flex items-center justify-center">
                <Cloud className="w-5 h-5 text-orange" />
              </div>
              <div className="text-lg font-semibold text-white">How We Use AWS</div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              AWS handles everything that doesn&apos;t need to happen at line
              speed: storing imagery, training and retraining models,
              managing the fleet of edge deployments, routing alerts, and
              powering the analytics behind the dashboard.
            </p>
            <ul className="flex flex-col gap-3">
              {aws.map((item) => (
                <li key={item} className="text-sm text-gray-400 flex gap-2">
                  <span className="text-orange mt-1">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ql-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-sm bg-blueprint/10 border border-blueprint/30 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-blueprint" />
              </div>
              <div className="text-lg font-semibold text-white">How We Use NVIDIA</div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              NVIDIA hardware and software run the part of the job that
              can&apos;t wait: scoring every unit as it passes the camera, at
              line speed, without a cloud round-trip.
            </p>
            <ul className="flex flex-col gap-3">
              {nvidia.map((item) => (
                <li key={item} className="text-sm text-gray-400 flex gap-2">
                  <span className="text-blueprint mt-1">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
