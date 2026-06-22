/* eslint-disable @next/next/no-img-element -- Yandex Metrika requires a noscript tracking pixel. */
"use client";

import { useEffect, useRef, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

declare global {
  interface Window {
    ym?: (...args: unknown[]) => void;
  }
}

function YandexMetrikaInternal() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialPage = useRef(true);
  const ymid = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;

  useEffect(() => {
    if (initialPage.current) {
      initialPage.current = false;
      return;
    }
    if (ymid && window.ym) window.ym(Number(ymid), "hit", window.location.href);
  }, [pathname, searchParams, ymid]);

  if (!ymid) return null;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${Number(ymid)},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`,
        }}
      />
      <noscript><div><img src={`https://mc.yandex.ru/watch/${ymid}`} style={{ position: "absolute", left: "-9999px" }} alt="" /></div></noscript>
    </>
  );
}

export function YandexMetrika() {
  return <Suspense fallback={null}><YandexMetrikaInternal /></Suspense>;
}

export const ymGoal = (goalName: string, params?: Record<string, unknown>) => {
  const ymid = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (ymid && typeof window !== "undefined" && window.ym) {
    window.ym(Number(ymid), "reachGoal", goalName, params);
  }
};
