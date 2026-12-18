import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for UNIGROW Garden Shop & Landscapes covering enquiry submissions, contact details, and cookie preferences.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
          Legal &amp; Privacy
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#556157]">
          Applies to {siteConfig.brandName} ({siteConfig.corporateGroup.parentEntity}).
        </p>

        <div className="space-y-5 text-sm sm:text-base text-[#242B25] leading-relaxed pt-4 border-t border-[#E1E8DC]">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a quote or product enquiry form on this website, we
              collect the contact and project details you voluntarily provide—specifically
              your full name, email address, phone number, selected service or product
              category, project location, and enquiry message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              2. How We Use Your Information
            </h2>
            <p>
              Enquiry details are used solely to respond to your request, arrange site
              consultations, prepare landscaping quotations, or confirm horticultural
              product supply from our Coimbatore and Dharmapuri offices. We do not sell
              or rent customer contact information to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              3. Cookies &amp; Local Storage
            </h2>
            <p>
              This website uses essential browser storage to remember your privacy
              preferences and support smooth form navigation. You may choose Essential
              Only or Accept All via the cookie preference banner at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              4. Contact Regarding Privacy
            </h2>
            <p>
              For questions or requests to update or remove submitted enquiry records,
              email{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#174D2A] font-semibold underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${siteConfig.contact.phones[0].replace(/\s+/g, "")}`}
                className="text-[#174D2A] font-semibold underline"
              >
                {siteConfig.contact.phones[0]}
              </a>
              . You may also review our{" "}
              <Link href="/terms-and-conditions" className="text-[#174D2A] underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
