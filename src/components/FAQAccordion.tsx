"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types/cms";

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-[#E1E8DC] bg-white overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-heading font-semibold text-[#174D2A] hover:bg-[#F7F9F4] transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#2E7D32] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm text-[#556157] leading-relaxed border-t border-[#E1E8DC]/60">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
