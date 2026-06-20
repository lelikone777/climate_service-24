"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export function useUtm() {
  const searchParams = useSearchParams();
  const [utmData, setUtmData] = useState<Record<string, string>>({});

  useEffect(() => {
    // Collect from URL
    const source = searchParams.get("utm_source");
    const medium = searchParams.get("utm_medium");
    const campaign = searchParams.get("utm_campaign");
    const content = searchParams.get("utm_content");
    const term = searchParams.get("utm_term");
    const yclid = searchParams.get("yclid");

    const newUtm: Record<string, string> = {};
    if (source) newUtm.source = source;
    if (medium) newUtm.medium = medium;
    if (campaign) newUtm.campaign = campaign;
    if (content) newUtm.content = content;
    if (term) newUtm.term = term;

    // Load existing from session/local storage
    const storedUtmStr = sessionStorage.getItem("utmData");
    const storedYclid = sessionStorage.getItem("yclid");

    let storedUtm = {};
    if (storedUtmStr) {
      try {
        storedUtm = JSON.parse(storedUtmStr);
      } catch (e) {}
    }

    const mergedUtm = { ...storedUtm, ...newUtm };
    const mergedYclid = yclid || storedYclid;

    if (Object.keys(newUtm).length > 0) {
      sessionStorage.setItem("utmData", JSON.stringify(mergedUtm));
    }
    if (yclid) {
      sessionStorage.setItem("yclid", yclid);
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtmData({
      utm: mergedUtm as any,
      yclid: mergedYclid || "",
    });
  }, [searchParams]);

  return utmData;
}
