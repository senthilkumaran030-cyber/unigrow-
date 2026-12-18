import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, ExternalLink, Globe2, Info } from "lucide-react";
import { exportsConfig, siteConfig } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Agricultural Exports | Agile India Exports",
  description:
    "Learn about our associated agricultural export division, Agile India Exports under Aginex Business Ventures Pvt. Ltd., distinct from UNIGROW's domestic landscaping and garden retail services.",
  openGraph: {
    title: "Agricultural Exports — Agile India Exports & Aginex Business Ventures",
    description:
      "International agricultural and organic input exports through Agile India Exports, clearly distinct from UNIGROW Garden Shop & Landscapes.",
  },
};

export default function ExportsPage() {
  return (
    <>
      <section className="bg-[#10291B] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#78B83F]">
            Associated Export Operations
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-5xl font-bold max-w-3xl leading-tight">
            {exportsConfig.headline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-3xl leading-relaxed">
            {exportsConfig.introduction}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={exportsConfig.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#78B83F] hover:bg-[#F47721] text-[#10291B] hover:text-white font-semibold text-sm px-6 py-3 transition-colors"
            >
              <span>Visit Agile India Exports</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3 transition-colors"
            >
              <span>About {siteConfig.corporateGroup.parentEntity}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Distinction Callout */}
          <div className="rounded-3xl bg-white border border-[#2E7D32]/25 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4 shadow-xs">
            <div className="w-11 h-11 rounded-2xl bg-[#174D2A]/10 text-[#174D2A] flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-[#F47721]" />
            </div>
            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-[#10291B]">
                UNIGROW Domestic Services vs. Agile India Exports
              </h2>
              <p className="text-sm sm:text-base text-[#556157] leading-relaxed">
                {exportsConfig.distinctionNotice}
              </p>
              <div className="pt-1 flex flex-wrap gap-4 text-xs font-semibold text-[#174D2A]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#2E7D32]" />
                  Corporate Parent: {exportsConfig.corporateParent}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#2E7D32]" />
                  Export Portal:{" "}
                  <a
                    href={exportsConfig.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#F47721]"
                  >
                    agileindiaexports.com
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Export Categories */}
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10291B] mb-2">
              Associated Export Product Divisions
            </h2>
            <p className="text-sm sm:text-base text-[#556157] mb-7 max-w-2xl">
              {exportsConfig.internationalMarketsNote}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {exportsConfig.categories.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-2xl bg-white border border-[#E1E8DC] p-6 space-y-4"
                >
                  <h3 className="font-heading text-xl font-bold text-[#174D2A]">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#556157] leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-[#E1E8DC]">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm font-medium text-[#242B25]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* External Link CTA */}
          <div className="rounded-3xl bg-[#174D2A] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-2xl font-bold">
                Looking for International Export Enquiries?
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Visit Agile India Exports directly for overseas agricultural commodity
                and bulk export specifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={exportsConfig.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#78B83F] hover:bg-[#F47721] text-[#10291B] hover:text-white font-semibold text-sm px-6 py-3 transition-colors"
              >
                <span>agileindiaexports.com</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 transition-colors"
              >
                <span>UNIGROW Domestic Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
