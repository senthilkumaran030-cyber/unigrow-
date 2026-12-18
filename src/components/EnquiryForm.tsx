"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Send, MessageCircle } from "lucide-react";
import { services, products, siteConfig } from "@/lib/cms";

interface EnquiryFormProps {
  defaultServiceOrProduct?: string;
  enquiryType?: "quote" | "product" | "bulk" | "general";
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

export function EnquiryForm({
  defaultServiceOrProduct = "",
  enquiryType = "quote",
  compact = false,
  heading,
  subheading,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceRequired, setServiceRequired] = useState(defaultServiceOrProduct);
  const [projectLocation, setProjectLocation] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [successRef, setSuccessRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          serviceRequired,
          projectLocation,
          message,
          enquiryType,
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error ?? "Please verify your details and try again.");
        setFieldErrors(data.fieldErrors ?? {});
        return;
      }

      setSuccessRef(data.referenceId ?? "RECEIVED");
      setFullName("");
      setEmail("");
      setPhone("");
      setProjectLocation("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending your enquiry. Please call +91 7904883484 directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello UNIGROW Garden Shop & Landscapes, I would like to enquire about ${
      serviceRequired || "landscaping and gardening solutions"
    }.`
  )}`;

  if (successRef) {
    return (
      <div className="rounded-2xl bg-white border border-[#E1E8DC] p-8 shadow-sm text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#78B83F]/15 text-[#174D2A] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#174D2A]">
          Enquiry Received
        </h3>
        <p className="text-sm text-[#556157] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to UNIGROW Garden Shop &amp; Landscapes. Your reference ID is{" "}
          <span className="font-semibold text-[#174D2A]">{successRef}</span>. Our team will contact you shortly.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSuccessRef(null)}
            className="px-5 py-2.5 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2E7D32]/30 text-[#174D2A] hover:bg-[#F7F9F4] text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#2E7D32]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl bg-white border border-[#E1E8DC] shadow-sm ${
        compact ? "p-6" : "p-6 sm:p-8"
      }`}
    >
      {(heading || subheading) && (
        <div className="mb-6">
          {heading && (
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#174D2A]">
              {heading}
            </h3>
          )}
          {subheading && (
            <p className="mt-1.5 text-sm text-[#556157]">{subheading}</p>
          )}
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-fullName" className="block text-xs font-semibold uppercase tracking-wide text-[#242B25] mb-1.5">
            Full Name *
          </label>
          <input
            id="enquiry-fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#E1E8DC] bg-[#F7F9F4]/60 px-4 py-2.5 text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-wide text-[#242B25] mb-1.5">
            Email Address *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#E1E8DC] bg-[#F7F9F4]/60 px-4 py-2.5 text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold uppercase tracking-wide text-[#242B25] mb-1.5">
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-[#E1E8DC] bg-[#F7F9F4]/60 px-4 py-2.5 text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-service" className="block text-xs font-semibold uppercase tracking-wide text-[#242B25] mb-1.5">
            Service / Product Required *
          </label>
          <select
            id="enquiry-service"
            name="serviceRequired"
            required
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="w-full rounded-xl border border-[#E1E8DC] bg-[#F7F9F4]/60 px-4 py-2.5 text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          >
            <option value="">Select a service or product...</option>
            <optgroup label="Landscaping &amp; Gardening Services">
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Garden Products &amp; Supplies">
              {products.map((p) => (
                <option key={p.slug} value={`Product: ${p.title}`}>
                  {p.title}
                </option>
              ))}
            </optgroup>
            <option value="General Consultation">General Consultation</option>
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.serviceRequired}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-location" className="block text-xs font-semibold uppercase tracking-wide text-[#242B25] mb-1.5">
            Project Location / City *
          </label>
          <input
            id="enquiry-location"
            name="projectLocation"
            type="text"
            required
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
            placeholder="e.g., Vadavalli, Coimbatore / Dharmapuri / Tamil Nadu"
            className="w-full rounded-xl border border-[#E1E8DC] bg-[#F7F9F4]/60 px-4 py-2.5 text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
          {fieldErrors.projectLocation && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.projectLocation}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="block text-xs font-semibold uppercase tracking-wide text-[#242B25] mb-1.5">
            Message / Garden Requirements *
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your approximate garden area, property type, or product enquiry details..."
            className="w-full rounded-xl border border-[#E1E8DC] bg-[#F7F9F4]/60 px-4 py-2.5 text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] disabled:opacity-60 text-white font-semibold text-sm px-7 py-3 shadow-sm transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? "Sending Enquiry..." : "Submit Enquiry"}</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2E7D32]/30 text-[#174D2A] hover:bg-[#F7F9F4] font-semibold text-sm px-5 py-3 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#2E7D32]" aria-hidden="true" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </form>
  );
}
