import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F7F9F4]">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#174D2A]/10 text-[#174D2A] flex items-center justify-center mx-auto">
          <Sprout className="w-8 h-8 text-[#2E7D32]" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F47721]">
          404 · Page Not Found
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
          This Garden Path Couldn&apos;t Be Found
        </h1>
        <p className="text-sm sm:text-base text-[#556157] leading-relaxed">
          The page you are looking for may have moved or is unavailable. Explore our
          landscaping services, horticultural products, or return to the homepage.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white font-semibold text-sm px-6 py-3 transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E1E8DC] text-[#174D2A] font-semibold text-sm px-6 py-3 transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
