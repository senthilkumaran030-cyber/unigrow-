import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "header" | "footer";
  showTextLockup?: boolean;
}

export function BrandLogo({
  variant = "header",
  showTextLockup = true,
}: BrandLogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#78B83F] rounded-xl"
      aria-label="UNIGROW Garden Shop & Landscapes — Home"
    >
      <div
        className={`relative shrink-0 rounded-full overflow-hidden shadow-sm ring-1 ${
          isFooter
            ? "w-14 h-14 ring-white/25 bg-white/95"
            : "w-12 h-12 sm:w-13 sm:h-13 ring-[#174D2A]/15 bg-white"
        }`}
      >
        <Image
          src="/images/unigrow-logo.png"
          alt="UNIGROW Garden Shop & Landscapes Official Logo — Make Your Plants Happy and Healthy"
          fill
          sizes="64px"
          className="object-contain"
          priority={!isFooter}
        />
      </div>

      {showTextLockup && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-heading font-bold tracking-tight text-lg sm:text-xl transition-colors ${
              isFooter
                ? "text-white group-hover:text-[#78B83F]"
                : "text-[#174D2A] group-hover:text-[#2E7D32]"
            }`}
          >
            UNIGROW
          </span>
          <span
            className={`text-[11px] font-semibold tracking-wider uppercase ${
              isFooter ? "text-[#78B83F]" : "text-[#2E7D32]"
            }`}
          >
            Garden Shop &amp; Landscapes
          </span>
        </div>
      )}
    </Link>
  );
}
