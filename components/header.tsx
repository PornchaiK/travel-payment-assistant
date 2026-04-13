"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/constants";
import { locales } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";

export function Header({ locale }: { locale: Locale }) {
  const copy = getLocaleCopy(locale);
  const altLocale = locales.find((value) => value !== locale) ?? "en";
  const altLabel = copy.switchLabel;
  const currentPath = usePathname();
  const localizedPath = currentPath.startsWith(`/${locale}`) ? currentPath.slice(locale.length + 1) : "";
  const normalizedPath = localizedPath.startsWith("/") ? localizedPath : `/${localizedPath}`;
  const switchHref = `/${altLocale}${normalizedPath === "/" ? "" : normalizedPath}`;

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <div className="grid-shell flex min-h-[4.75rem] flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs uppercase tracking-[0.18em] text-tide">{copy.brandEyebrow}</span>
          <Link href={`/${locale}`} className="text-base font-semibold tracking-[0.03em]">
            {copy.brandName}
          </Link>
        </div>
        <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300 md:justify-end">
          {copy.nav.guides.map((item) => (
            <Link key={item.href} href={`/${locale}${item.href}`} className="transition hover:text-sand">
              {item.label}
            </Link>
          ))}
          <Link href={`/${locale}${copy.nav.planner.href}`} className="transition hover:text-sand">
            {copy.nav.planner.label}
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 p-1">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-sand">{locale.toUpperCase()}</span>
            <Link href={switchHref} className="px-3 py-1 text-xs text-slate-300 transition hover:text-sand">
              {altLabel}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
