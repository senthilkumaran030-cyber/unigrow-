import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DynamicCopyrightYear } from "@/components/DynamicCopyrightYear";
import { services, products, siteConfig } from "@/lib/cms";

function SocialBrandIcon({ name }: { name: string }) {
  switch (name) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.81ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function SiteFooter() {
  const verifiedSocials = siteConfig.socialChannels.filter(
    (s) => s.status === "verified" && s.url
  );

  return (
    <footer className="bg-[#10291B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="footer" />
            <p className="text-sm leading-relaxed text-white/80 max-w-sm">
              {siteConfig.footerDescription}
            </p>
            <div className="text-xs text-white/65 space-y-1">
              <p>Established in {siteConfig.establishedYear}</p>
              <p>
                Associated Group:{" "}
                <span className="text-white/85 font-medium">
                  {siteConfig.corporateGroup.parentEntity}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#78B83F] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Our Projects
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/exports" className="hover:text-white transition-colors">
                  Exports (Agile India)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white transition-colors">
                  Search Site
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#78B83F] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#78B83F] mb-4">
              Our Products
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#78B83F]">
              Contact Us
            </h3>

            <div className="space-y-2.5 text-sm text-white/85">
              {siteConfig.contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-[#78B83F] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F47721] shrink-0" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ))}

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 hover:text-[#78B83F] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#F47721] shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>

            <div className="space-y-3 pt-1 text-xs text-white/75 leading-relaxed">
              {siteConfig.contact.locations.map((loc) => (
                <div key={loc.id} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#78B83F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-white block">{loc.city}</span>
                    <span>{loc.address}</span>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.corporateGroup.exportArmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78B83F] hover:text-white transition-colors pt-1"
            >
              <span>Agile India Exports</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Social Media Icons positioned directly above lower-left copyright corner */}
        {verifiedSocials.length > 0 && (
          <div className="mt-10 pb-5 flex items-center justify-center md:justify-start gap-3">
            {verifiedSocials.map((social) => (
              <a
                key={social.name}
                href={social.url!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`UNIGROW on ${social.name}`}
                title={social.name}
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#78B83F] text-white/90 hover:text-[#10291B] border border-white/15 hover:border-[#78B83F] flex items-center justify-center shadow-xs transition-all hover:-translate-y-0.5"
              >
                <SocialBrandIcon name={social.name} />
              </a>
            ))}
          </div>
        )}

        <div className="pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-xs text-white/65 text-center md:text-left">
          <p>
            &copy; <DynamicCopyrightYear /> {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="md:text-center">
            Powered by{" "}
            <a
              href="https://www.linkedin.com/in/senthil-kumaran-m-715a0a41a"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#78B83F] hover:text-white transition-colors underline underline-offset-4"
            >
              SENTHIL KUMARAN M
            </a>
          </p>
          <div className="flex items-center justify-center md:justify-end gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
