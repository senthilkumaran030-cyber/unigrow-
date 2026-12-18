import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/cms";

export function WhatsAppFloat() {
  const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello UNIGROW Garden Shop & Landscapes, I would like to enquire about landscaping services or garden products."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UNIGROW on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white px-4 py-3 shadow-lg border border-white/20 transition-transform hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 text-[#78B83F]" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp Us</span>
    </a>
  );
}
