import Link from "next/link";
import { ScanEye } from "lucide-react";

export default function Logo({ withWordmark = true }: { withWordmark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0">
      <div className="w-10 h-10 bg-steel-darker border border-orange/60 flex items-center justify-center">
        <ScanEye className="w-5 h-5 text-orange" />
      </div>
      {withWordmark && (
        <span className="font-bold text-lg tracking-tight hidden sm:block">
          Quality<span className="text-orange">Lens</span>
        </span>
      )}
    </Link>
  );
}
