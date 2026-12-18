"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "unigrow_cookie_consent_v1";

interface ConsentState {
  essential: true;
  analytics: boolean;
  savedAt: string;
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  function saveConsent(analytics: boolean) {
    const payload: ConsentState = {
      essential: true,
      analytics,
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
    setShowPreferences(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-40 rounded-2xl bg-[#10291B] text-white border border-white/15 shadow-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[#78B83F]">
          <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="font-heading font-semibold text-sm tracking-wide uppercase">
            Privacy &amp; Cookie Settings
          </h3>
        </div>
        <button
          type="button"
          onClick={() => saveConsent(false)}
          aria-label="Dismiss with essential cookies only"
          className="text-white/60 hover:text-white transition-colors p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-white/80">
        UNIGROW uses essential storage to keep quote forms and site preferences working smoothly. Read our{" "}
        <Link href="/privacy-policy" className="underline text-[#78B83F] hover:text-white">
          Privacy Policy
        </Link>{" "}
        for details.
      </p>

      {showPreferences && (
        <div className="mt-3 rounded-xl bg-white/5 border border-white/10 p-3 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">Essential Functionality</p>
              <p className="text-white/65">Always active for navigation and enquiry forms.</p>
            </div>
            <span className="text-[#78B83F] font-semibold">Required</span>
          </div>
          <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 cursor-pointer">
            <div>
              <p className="font-semibold text-white">Site Experience Preferences</p>
              <p className="text-white/65">Optional local preference memory.</p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#78B83F] rounded"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => saveConsent(true)}
          className="px-4 py-2 rounded-full bg-[#78B83F] hover:bg-[#69a634] text-[#10291B] font-semibold text-xs transition-colors cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => saveConsent(false)}
          className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs transition-colors cursor-pointer"
        >
          Essential Only
        </button>
        {showPreferences ? (
          <button
            type="button"
            onClick={() => saveConsent(analyticsEnabled)}
            className="px-3.5 py-2 rounded-full border border-[#78B83F]/60 text-[#78B83F] hover:bg-[#78B83F]/10 font-medium text-xs transition-colors cursor-pointer"
          >
            Save Choices
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowPreferences(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Manage
          </button>
        )}
      </div>
    </aside>
  );
}
