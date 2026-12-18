import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { siteConfig } from "@/lib/cms";

export function AnnouncementBar() {
  const { text, ctaLabel, ctaHref } = siteConfig.announcementBar;

  return (
    <div className="bg-[#10291B] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 font-medium text-white/95 text-center">
          <Sprout className="w-4 h-4 text-[#78B83F] shrink-0" aria-hidden="true" />
          <span>{text}</span>
        </div>
        <Link
          href={ctaHref}
          className="inline-flex items-center gap-1 rounded-full bg-white text-[#174D2A] hover:bg-[#78B83F] hover:text-[#10291B] px-3 py-0.5 text-xs font-semibold transition-colors"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
