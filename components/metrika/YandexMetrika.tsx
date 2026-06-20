"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

function YandexMetrikaInternal() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const ymid = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
    if (!ymid) return;

    const handleRouteChange = () => {
      // @ts-ignore
      if (typeof window !== "undefined" && window.ym) {
        // @ts-ignore
        window.ym(Number(ymid), "hit", window.location.href);
      }
    };

    handleRouteChange();
  }, [pathname, searchParams]);

  const ymid = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (!ymid) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
          m[i].l=1*new Date();
          for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
          k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
          (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

          ym(${ymid}, "init", {
                clickmap:true,
                trackLinks:true,
                accurateTrackBounce:true,
                webvisor:true
          });
        `,
      }}
    />
  );
}

export function YandexMetrika() {
  return (
    <Suspense fallback={null}>
      <YandexMetrikaInternal />
    </Suspense>
  );
}

// Function to safely dispatch goals
export const ymGoal = (goalName: string) => {
  if (typeof window !== "undefined") {
    // @ts-ignore
    if (window.ym) {
      const ymid = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
      if (ymid) {
         // @ts-ignore
        window.ym(Number(ymid), "reachGoal", goalName);
      }
    }
  }
};
