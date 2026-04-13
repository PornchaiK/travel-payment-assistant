"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/constants";
import type { PlannerEventInput } from "@/lib/schemas";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const postEvent = (payload: PlannerEventInput) => {
  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
    return;
  }

  void fetch("/api/events", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  });
};

export const trackClientEvent = (payload: PlannerEventInput) => {
  postEvent(payload);

  if (measurementId && typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", payload.eventName, {
      locale: payload.locale,
      page_path: payload.pagePath,
    });
  }
};

export function AnalyticsProvider({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const initialTracked = useRef(false);

  useEffect(() => {
    if (!pathname) {
      return;
    }

    trackClientEvent({
      eventName: "page_view",
      locale,
      pagePath: pathname,
    });

    if (!initialTracked.current) {
      initialTracked.current = true;
    }
  }, [locale, pathname]);

  if (!measurementId) {
    return null;
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="gtag-base" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', { send_page_view: false });
        `}
      </Script>
    </>
  );
}
