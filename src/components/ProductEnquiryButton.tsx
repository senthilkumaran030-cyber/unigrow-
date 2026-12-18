"use client";

import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, MessageSquare } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";

interface ProductEnquiryButtonProps {
  productName: string;
  label?: string;
  variant?: "primary" | "outline" | "inline";
  enquiryType?: "product" | "bulk";
}

export function ProductEnquiryButton({
  productName,
  label = "Product Enquiry",
  variant = "inline",
  enquiryType = "product",
}: ProductEnquiryButtonProps) {
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    return () => setOpen(false);
  }, []);

  const btnClass =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors cursor-pointer"
      : variant === "outline"
      ? "inline-flex items-center justify-center gap-2 rounded-full border border-[#174D2A]/25 text-[#174D2A] hover:bg-[#F7F9F4] font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer"
      : "inline-flex items-center gap-1.5 text-xs font-semibold text-[#F47721] hover:text-[#174D2A] transition-colors cursor-pointer";

  const modalContent =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-enquiry-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10291B]/70 backdrop-blur-xs"
          >
            <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#F7F9F4] p-2 shadow-2xl">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close product enquiry modal"
                className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-white border border-[#E1E8DC] text-[#242B25] hover:text-[#174D2A] flex items-center justify-center shadow-xs cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div id="product-enquiry-title" className="sr-only">
                Enquire about {productName}
              </div>
              <EnquiryForm
                compact
                enquiryType={enquiryType}
                defaultServiceOrProduct={`Product: ${productName}`}
                heading={`Enquire: ${productName}`}
                subheading="Ask about availability, pack options, or bulk horticultural supply from UNIGROW."
              />
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={btnClass}>
        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {modalContent}
    </>
  );
}
