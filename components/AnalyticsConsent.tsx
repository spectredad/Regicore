"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const CONSENT_KEY = "regicore_analytics_consent_v1";
const CONSENT_CHANGE_EVENT = "regicore:consent-change";
const OPEN_CONSENT_EVENT = "regicore:open-consent";
const GA_ID = "G-C1WCJ6N6FZ";
const CLARITY_ID = "zg4jhr1fsc";

type StoredConsent = "loading" | "unset" | "accepted" | "declined";

// In-memory fallback so Accept/Decline still work when browser storage is blocked.
let memoryConsent: "accepted" | "declined" | null = null;

function readStorageConsent(): "accepted" | "declined" | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (raw === "accepted" || raw === "declined") return raw;
  } catch {
    // Storage blocked (e.g. strict privacy mode)
  }
  return null;
}

function writeStorageConsent(value: "accepted" | "declined"): boolean {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
    return window.localStorage.getItem(CONSENT_KEY) === value;
  } catch {
    return false;
  }
}

function getClientConsentSnapshot(): StoredConsent {
  const persisted = readStorageConsent();
  if (persisted) {
    memoryConsent = persisted;
    return persisted;
  }
  return memoryConsent ?? "unset";
}

function getServerConsentSnapshot(): StoredConsent {
  return "loading";
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
  };
}

function loadAnalyticsScripts() {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown>;
  delete w[`ga-disable-${GA_ID}`];

  if (!document.getElementById("regicore-ga4-script")) {
    const dataLayer = (w.dataLayer as unknown[]) || [];
    w.dataLayer = dataLayer;
    if (typeof w.gtag !== "function") {
      w.gtag = function gtag(...args: unknown[]) {
        dataLayer.push(args);
      };
    }
    const gtag = w.gtag as (...args: unknown[]) => void;
    gtag("js", new Date());
    gtag("config", GA_ID);

    const gaScript = document.createElement("script");
    gaScript.id = "regicore-ga4-script";
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(gaScript);
  }

  if (!document.getElementById("regicore-clarity-script")) {
    const clarityFn =
      (w.clarity as ((...args: unknown[]) => void) & { q?: unknown[][] }) ||
      function clarity(...args: unknown[]) {
        (clarityFn.q = clarityFn.q || []).push(args);
      };
    w.clarity = clarityFn;

    const clarityScript = document.createElement("script");
    clarityScript.id = "regicore-clarity-script";
    clarityScript.async = true;
    clarityScript.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
    document.head.appendChild(clarityScript);
  }
}

function disableAnalytics() {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown>;
  w[`ga-disable-${GA_ID}`] = true;
  delete w.gtag;
  delete w.clarity;

  document.getElementById("regicore-ga4-script")?.remove();
  document.getElementById("regicore-clarity-script")?.remove();

  const host = window.location.hostname;
  const rootDomain = host.startsWith("www.") ? host.slice(3) : `.${host}`;
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const raw of cookies) {
    const name = raw.split("=")[0]?.trim();
    if (!name) continue;
    if (
      name === "_ga" ||
      name.startsWith("_ga_") ||
      name === "_gid" ||
      name === "_gat" ||
      name === "_clck" ||
      name === "_clsk"
    ) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${rootDomain}`;
    }
  }
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className={
        className ??
        "cursor-pointer text-left text-[14px] text-muted hover:text-ink transition-colors duration-300"
      }
    >
      Cookie settings
    </button>
  );
}

export default function AnalyticsConsent() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getClientConsentSnapshot,
    getServerConsentSnapshot
  );
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    if (consent === "accepted") {
      loadAnalyticsScripts();
    } else if (consent === "declined") {
      disableAnalytics();
    }
  }, [consent]);

  useEffect(() => {
    const onOpen = () => setManualOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
  }, []);

  const handleAccept = () => {
    memoryConsent = "accepted";
    writeStorageConsent("accepted");
    setManualOpen(false);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    loadAnalyticsScripts();
  };

  const handleDecline = () => {
    const wasAccepted = consent === "accepted";
    memoryConsent = "declined";
    const persisted = writeStorageConsent("declined");
    setManualOpen(false);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    disableAnalytics();
    if (wasAccepted && persisted) {
      window.location.reload();
    }
  };

  const isVisible = consent === "unset" || manualOpen;
  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Analytics preferences"
      className="fixed bottom-4 left-4 right-4 z-[100] rounded-2xl border border-[#0f1d1c]/15 bg-[#faf9f5] p-4 text-[#0f1d1c] shadow-[0_18px_45px_rgba(15,29,28,0.16)] sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-md sm:p-5"
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#1d635e]">
        Analytics cookies
      </p>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#52605e]">
        We use Google Analytics and Microsoft Clarity to see which pages people read. They stay off unless you click accept.{" "}
        <Link href="/privacy" className="font-medium text-[#0f1d1c] underline underline-offset-4 hover:text-[#1d635e]">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-4 flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={handleDecline}
          className="cursor-pointer rounded-full border border-[#0f1d1c]/20 bg-transparent px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0f1d1c] transition-colors hover:border-[#0f1d1c]/45"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="cursor-pointer rounded-full bg-[#1d635e] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#faf9f5] transition-colors hover:bg-[#0f1d1c]"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
