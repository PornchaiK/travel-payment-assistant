import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlannerForm } from "@/components/planner-form";
import { defaultLocale, locales, type Locale } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
  const copy = getLocaleCopy(safeLocale);

  return {
    title: copy.planner.title,
    description: copy.planner.lead,
  };
}

export default async function PlannerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getLocaleCopy(safeLocale).planner;

  return (
    <div className="py-12">
      <div className="grid-shell">
        <div className="mb-6 flex flex-wrap gap-2 text-sm text-slate-300">
          <span>{safeLocale === "en" ? "Home" : "首页"}</span>
          <span>/</span>
          <span>{copy.title}</span>
        </div>
        <section className="pb-10">
          <p className="eyebrow text-xs">{copy.heroEyebrow}</p>
          <h1 className="display-type mt-4 text-[clamp(2.8rem,7vw,5.3rem)] leading-[0.94] text-sand">{copy.title}</h1>
          <p className="body-copy mt-6 max-w-3xl text-lg">{copy.lead}</p>
        </section>
        <PlannerForm locale={safeLocale} />
      </div>
    </div>
  );
}
