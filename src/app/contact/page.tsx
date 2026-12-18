import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/cms";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Request a Free Quote",
  description:
    "Contact UNIGROW Garden Shop & Landscapes in Coimbatore and Dharmapuri, Tamil Nadu. Call +91 7904883484 or +91 6380887349, email info@unigrowlandscapes.com, or request a free landscaping quote.",
  openGraph: {
    title: "Contact UNIGROW Garden Shop & Landscapes",
    description:
      "Reach our Coimbatore and Dharmapuri teams for landscaping quotes, garden maintenance (AMC), and product enquiries.",
  },
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello UNIGROW Garden Shop & Landscapes, I would like to discuss a landscaping or gardening requirement."
  )}`;

  return (
    <>
      <section className="bg-[#10291B] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#78B83F]">
            Contact Us
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-5xl font-bold max-w-3xl leading-tight">
            Let&apos;s Create Something Green Together
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Connect with UNIGROW Garden Shop &amp; Landscapes in Coimbatore or
            Dharmapuri for site visits, custom landscape quotes, garden maintenance
            contracts, and horticultural supplies.
          </p>
        </div>
      </section>

      <section id="quote-form" className="py-16 bg-[#F7F9F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            {/* Phone & Email Card */}
            <div className="rounded-2xl bg-white border border-[#E1E8DC] p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#10291B]">
                Direct Enquiries
              </h2>
              <div className="space-y-3">
                {siteConfig.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F9F4] hover:bg-[#78B83F]/15 transition-colors text-[#174D2A] font-semibold text-sm"
                  >
                    <Phone className="w-4 h-4 text-[#F47721] shrink-0" />
                    <span>{phone}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F9F4] hover:bg-[#78B83F]/15 transition-colors text-[#174D2A] font-semibold text-sm break-all"
                >
                  <Mail className="w-4 h-4 text-[#F47721] shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-3 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#78B83F]" />
                  <span>Chat on WhatsApp (+91 7904883484)</span>
                </a>
              </div>
            </div>

            {/* Verified Office Locations */}
            <div className="space-y-4">
              {siteConfig.contact.locations.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-2xl bg-white border border-[#E1E8DC] p-6 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#174D2A]/10 text-[#174D2A] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#2E7D32]" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#10291B]">
                        {loc.label}
                      </h3>
                      <p className="mt-1 text-sm text-[#556157] leading-relaxed">
                        {loc.address}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      loc.mapQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              heading="Send a Quote or Product Enquiry"
              subheading="Provide your contact details, required service or product, and project location. All enquiries are validated and logged immediately."
            />
          </div>
        </div>
      </section>
    </>
  );
}
