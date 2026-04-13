import Link from "next/link";
import type { Locale } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";

export function Footer({ locale }: { locale: Locale }) {
  const copy = getLocaleCopy(locale);

  return (
    <footer className="pb-12 pt-8">
      <div className="grid-shell">
        <div className="glass-panel flex flex-col gap-4 rounded-shell px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">{copy.footer.title}</p>
            <p className="body-copy mt-2 max-w-2xl text-sm">{copy.footer.body}</p>
          </div>
          <Link
            href={`/${locale}${copy.nav.planner.href}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-brass to-coral px-6 font-semibold text-slate-950 transition hover:-translate-y-0.5"
          >
            {copy.footer.cta}
          </Link>
        </div>
      </div>
    </footer>
  );
}
