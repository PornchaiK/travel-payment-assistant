import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrackedLink } from "@/components/tracked-link";
import { defaultLocale, guideSlugs, locales, type GuideSlug, type Locale } from "@/lib/constants";
import { getGuideContent } from "@/lib/content";

type RouteParams = {
  locale: string;
  slug: string;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => guideSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;

  if (!guideSlugs.includes(slug as GuideSlug)) {
    return {};
  }

  const guide = await getGuideContent(safeLocale, slug as GuideSlug);
  return {
    title: guide.frontmatter.title,
    description: guide.frontmatter.description,
  };
}

export default async function GuidePage({ params }: { params: Promise<RouteParams> }) {
  const { locale, slug } = await params;

  if (!locales.includes(locale as Locale) || !guideSlugs.includes(slug as GuideSlug)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const safeSlug = slug as GuideSlug;
  const guide = await getGuideContent(safeLocale, safeSlug);
  const pagePath = `/${safeLocale}/thailand/${safeSlug}`;

  return (
    <div className="py-12">
      <div className="grid-shell">
        <div className="mb-6 flex flex-wrap gap-2 text-sm text-slate-300">
          <span>{safeLocale === "en" ? "Home" : "首页"}</span>
          <span>/</span>
          <span>{guide.frontmatter.title}</span>
        </div>

        <section className="pb-10">
          <p className="eyebrow text-xs">{guide.frontmatter.eyebrow}</p>
          <h1 className="display-type mt-4 text-[clamp(2.8rem,7vw,5.3rem)] leading-[0.94] text-sand">
            {guide.frontmatter.heroTitle}
          </h1>
          <p className="body-copy mt-6 max-w-3xl text-lg">{guide.frontmatter.heroLead}</p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(280px,0.92fr)]">
          <article className="glass-panel prose-guide rounded-shell p-6 md:p-8">{guide.content}</article>

          <aside className="glass-panel rounded-shell p-6 lg:sticky lg:top-24 lg:h-fit">
            <p className="eyebrow text-xs">{guide.frontmatter.panelTitle}</p>
            <p className="body-copy mt-4">{guide.frontmatter.panelBody}</p>
            <div className="mt-6 space-y-3">
              <TrackedLink
                href={`/${safeLocale}${guide.frontmatter.panelPrimaryHref}`}
                locale={safeLocale}
                pagePath={pagePath}
                className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-white/20"
              >
                <span>{guide.frontmatter.panelPrimaryLabel}</span>
                <span className="text-brass">{guide.frontmatter.panelPrimaryText}</span>
              </TrackedLink>
              <TrackedLink
                href={guide.frontmatter.panelSecondaryHref}
                locale={safeLocale}
                pagePath={pagePath}
                className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-white/20"
              >
                <span>{guide.frontmatter.panelSecondaryLabel}</span>
                <span className="text-brass">{guide.frontmatter.panelSecondaryText}</span>
              </TrackedLink>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
