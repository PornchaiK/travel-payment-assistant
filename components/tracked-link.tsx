"use client";

import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/constants";
import type { PlannerInput } from "@/lib/schemas";
import { trackClientEvent } from "@/components/analytics-provider";

type TrackedLinkProps = LinkProps & {
  className?: string;
  children: ReactNode;
  locale: Locale;
  pagePath: string;
  plannerContext?: Partial<PlannerInput>;
};

export function TrackedLink({ className, children, locale, pagePath, plannerContext, ...props }: TrackedLinkProps) {
  return (
    <Link
      {...props}
      className={className}
      onClick={() => {
        trackClientEvent({
          eventName: "partner_click",
          locale,
          pagePath,
          plannerContext,
        });
      }}
    >
      {children}
    </Link>
  );
}
