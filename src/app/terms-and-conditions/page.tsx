import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website use, service consultations, and product enquiries for UNIGROW Garden Shop & Landscapes.",
};

export default function TermsPage() {
  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
          Legal &amp; Terms
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#556157]">
          Governing use of {siteConfig.brandName} digital services.
        </p>

        <div className="space-y-5 text-sm sm:text-base text-[#242B25] leading-relaxed pt-4 border-t border-[#E1E8DC]">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              1. Service &amp; Product Enquiries
            </h2>
            <p>
              Information presented on this website describes UNIGROW&apos;s landscaping
              services and horticultural product categories. Submitting a quote or
              product enquiry does not create a binding contract; formal pricing,
              timelines, and scope of work are confirmed separately following site
              evaluation or direct quotation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              2. Product Availability
            </h2>
            <p>
              Live plants, planters, organic manures, bio-fertilizers, cocopeat, and
              horticultural tools are subject to seasonal and regional availability at
              our Coimbatore and Dharmapuri centers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              3. Associated Export Operations
            </h2>
            <p>
              International agricultural export orders are operated independently via{" "}
              <a
                href={siteConfig.corporateGroup.exportArmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#174D2A] font-semibold underline"
              >
                {siteConfig.corporateGroup.exportArmName}
              </a>{" "}
              under {siteConfig.corporateGroup.parentEntity} and are subject to separate
              export trade terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              4. Intellectual Property
            </h2>
            <p>
              The UNIGROW name, logo mark, and tagline &ldquo;{siteConfig.tagline}&rdquo;
              are proprietary brand assets. Unauthorized reproduction or misrepresentation
              is prohibited. View our{" "}
              <Link href="/privacy-policy" className="text-[#174D2A] underline">
                Privacy Policy
              </Link>{" "}
              for data handling practices.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
