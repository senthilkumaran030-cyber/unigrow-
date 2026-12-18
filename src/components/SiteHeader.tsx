"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Phone,
  Search,
  X,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LucideIconMap } from "@/components/LucideIconMap";
import { services, products, siteConfig } from "@/lib/cms";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState<"services" | "products" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<"services" | "products" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef<HTMLDivElement>(null);

  // Reset transient menus when Next.js Activity hides or transitions routes
  useLayoutEffect(() => {
    return () => {
      setOpenMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);
    };
  }, [pathname]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeAll() {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    closeAll();
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  const primaryPhone = siteConfig.contact.phones[0];
  const primaryTel = `tel:${primaryPhone.replace(/\s+/g, "")}`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E1E8DC] shadow-[0_1px_12px_rgba(16,41,27,0.05)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <BrandLogo variant="header" />

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-1">
            <Link
              href="/"
              onNavigate={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                  : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              onNavigate={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                pathname === "/about"
                  ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                  : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
              }`}
            >
              About Us
            </Link>

            {/* Our Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenMenu((prev) => (prev === "services" ? null : "services"))
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  pathname.startsWith("/services")
                    ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                    : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
                }`}
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "services" && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="rounded-2xl bg-white border border-[#E1E8DC] shadow-xl p-2">
                    <div className="px-3 py-2 border-b border-[#E1E8DC] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#174D2A]">
                        Landscaping &amp; Care
                      </span>
                      <Link
                        href="/services"
                        onNavigate={closeAll}
                        className="text-xs font-semibold text-[#2E7D32] hover:text-[#F47721] inline-flex items-center gap-1"
                      >
                        View All <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <ul className="py-1.5 space-y-0.5">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            onNavigate={closeAll}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F7F9F4] transition-colors group"
                          >
                            <span className="w-8 h-8 rounded-lg bg-[#174D2A]/8 text-[#174D2A] group-hover:bg-[#174D2A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                              <LucideIconMap name={service.iconName} className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-medium text-[#242B25] group-hover:text-[#174D2A]">
                              {service.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Our Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("products")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "products"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenMenu((prev) => (prev === "products" ? null : "products"))
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  pathname.startsWith("/products")
                    ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                    : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
                }`}
              >
                <span>Our Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenu === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "products" && (
                <div className="absolute left-0 top-full pt-2 w-[440px] z-50">
                  <div className="rounded-2xl bg-white border border-[#E1E8DC] shadow-xl p-3">
                    <div className="px-2 py-2 border-b border-[#E1E8DC] flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#174D2A]">
                        Garden &amp; Horticultural Supplies
                      </span>
                      <Link
                        href="/products"
                        onNavigate={closeAll}
                        className="text-xs font-semibold text-[#2E7D32] hover:text-[#F47721] inline-flex items-center gap-1"
                      >
                        All Products <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <ul className="grid grid-cols-2 gap-1">
                      {products.map((product) => (
                        <li key={product.slug}>
                          <Link
                            href={`/products/${product.slug}`}
                            onNavigate={closeAll}
                            className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-[#F7F9F4] transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-[#78B83F]/15 text-[#174D2A] group-hover:bg-[#174D2A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                              <LucideIconMap name={product.iconName} className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-[#242B25] group-hover:text-[#174D2A] leading-snug">
                              {product.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/projects"
              onNavigate={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.startsWith("/projects")
                  ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                  : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
              }`}
            >
              Our Projects
            </Link>

            <Link
              href="/blog"
              onNavigate={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname.startsWith("/blog")
                  ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                  : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
              }`}
            >
              Blog
            </Link>

            <Link
              href="/exports"
              onNavigate={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/exports"
                  ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                  : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
              }`}
            >
              Exports
            </Link>

            <Link
              href="/contact"
              onNavigate={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                pathname === "/contact"
                  ? "text-[#174D2A] font-semibold bg-[#F7F9F4]"
                  : "text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4]"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search UNIGROW website"
              className="p-2.5 rounded-full text-[#242B25] hover:text-[#174D2A] hover:bg-[#F7F9F4] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href={primaryTel}
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#174D2A] hover:text-[#2E7D32] px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
              <span>{primaryPhone}</span>
            </a>

            <Link
              href="/contact#quote-form"
              onNavigate={closeAll}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white font-semibold text-sm px-5 py-2.5 shadow-sm transition-all whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2.5 rounded-xl border border-[#E1E8DC] text-[#174D2A] hover:bg-[#F7F9F4] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Inline Search Drawer */}
        {searchOpen && (
          <div className="py-3 border-t border-[#E1E8DC]">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#556157] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services, cocopeat, bio-fertilizers, landscape design, blog..."
                  aria-label="Search site content"
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E1E8DC] bg-[#F7F9F4] text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E1E8DC] bg-white max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
            <Link
              href="/"
              onNavigate={closeAll}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
            >
              Home
            </Link>
            <Link
              href="/about"
              onNavigate={closeAll}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
            >
              About Us
            </Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "services" ? null : "services"))
                }
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "services" && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  <Link
                    href="/services"
                    onNavigate={closeAll}
                    className="block px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-[#174D2A] bg-[#F7F9F4]"
                  >
                    All Services Overview
                  </Link>
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      onNavigate={closeAll}
                      className="block px-3 py-2 rounded-lg text-sm text-[#242B25] hover:bg-[#F7F9F4]"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Products Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "products" ? null : "products"))
                }
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
              >
                <span>Our Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  <Link
                    href="/products"
                    onNavigate={closeAll}
                    className="block px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-[#174D2A] bg-[#F7F9F4]"
                  >
                    All Product Categories
                  </Link>
                  {products.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      onNavigate={closeAll}
                      className="block px-3 py-2 rounded-lg text-sm text-[#242B25] hover:bg-[#F7F9F4]"
                    >
                      {p.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/projects"
              onNavigate={closeAll}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
            >
              Our Projects
            </Link>
            <Link
              href="/blog"
              onNavigate={closeAll}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
            >
              Blog
            </Link>
            <Link
              href="/exports"
              onNavigate={closeAll}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
            >
              Exports
            </Link>
            <Link
              href="/contact"
              onNavigate={closeAll}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#242B25] hover:bg-[#F7F9F4]"
            >
              Contact Us
            </Link>

            <div className="pt-3 mt-3 border-t border-[#E1E8DC] flex flex-col gap-2.5">
              <a
                href={primaryTel}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#174D2A]/25 py-2.5 text-sm font-semibold text-[#174D2A]"
              >
                <Phone className="w-4 h-4 text-[#F47721]" />
                <span>Call {primaryPhone}</span>
              </a>
              <Link
                href="/contact#quote-form"
                onNavigate={closeAll}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174D2A] text-white py-2.5 text-sm font-semibold"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
