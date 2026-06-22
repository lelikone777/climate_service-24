"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const STORAGE_KEY = "leadAttribution:v1";

type Attribution = {
  utm?: Record<string, string>;
  yclid?: string;
  clientId?: string;
  landingPage?: string;
  referrer?: string;
  firstTouchAt?: string;
};

export function useUtm() {
  const searchParams = useSearchParams();
  const [attribution, setAttribution] = useState<Attribution>({});

  useEffect(() => {
    let active = true;
    const keys = ["source", "medium", "campaign", "content", "term"] as const;
    const currentUtm: Record<string, string> = {};
    for (const key of keys) {
      const value = searchParams.get(`utm_${key}`);
      if (value) currentUtm[key] = value;
    }

    let stored: Attribution = {};
    try {
      stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Attribution;
    } catch {
      stored = {};
    }

    const next: Attribution = {
      ...stored,
      utm: Object.keys(currentUtm).length ? { ...(stored.utm || {}), ...currentUtm } : stored.utm,
      yclid: searchParams.get("yclid") || stored.yclid,
      landingPage: stored.landingPage || window.location.href,
      referrer: stored.referrer || document.referrer || undefined,
      firstTouchAt: stored.firstTouchAt || new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    queueMicrotask(() => {
      if (active) setAttribution(next);
    });

    const ymid = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
    if (ymid && window.ym) {
      window.ym(Number(ymid), "getClientID", (clientId: string) => {
        const withClientId = { ...next, clientId };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(withClientId));
        if (active) setAttribution(withClientId);
      });
    }

    return () => {
      active = false;
    };
  }, [searchParams]);

  return attribution;
}
