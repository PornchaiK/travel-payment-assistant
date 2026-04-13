import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { defaultLocale, locales, type Locale } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const safeLocale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
  const copy = getLocaleCopy(safeLocale);
  const plannerPreview =
    safeLocale === "en"
      ? [
          {
            title: "Best way to pay in Thailand",
            body: "Card, cash, and Thai QR guidance without pretending every merchant works the same way.",
          },
          {
            title: "Best SIM or eSIM for this trip",
            body: "Choose between buying before departure or fixing connectivity after landing.",
          },
          {
            title: "Backup steps before arrival",
            body: "Keep one practical fallback for payments, connectivity, and airport transfer.",
          },
        ]
      : [
          {
            title: "在泰国最适合的支付方式",
            body: "不会假设所有商户都一样，而是给出卡、现金和本地二维码的现实组合。",
          },
          {
            title: "适合本次行程的 SIM 或 eSIM",
            body: "帮你判断是出发前先买，还是落地后再处理网络更合适。",
          },
          {
            title: "到达前需要备好的备用方案",
            body: "覆盖支付、网络和机场到酒店的第一步，不让首日体验被卡住。",
          },
        ];

  return (
    <>
      <section className="relative grid min-h-[calc(100svh-4.75rem)] items-center">
        <div className="grid-shell grid gap-8 py-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-xs">{copy.hero.eyebrow}</p>
            <h1 className="display-type mt-4 text-[clamp(3rem,8vw,6.2rem)] leading-[0.94] text-sand">
              {copy.hero.title}
            </h1>
            <p className="body-copy mt-6 max-w-2xl text-lg md:text-xl">{copy.hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/${safeLocale}/thailand/plan`}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-brass to-coral px-6 font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                {copy.hero.primaryCta}
              </Link>
              <Link
                href={`/${safeLocale}/thailand/how-to-pay`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 px-6 text-sand transition hover:-translate-y-0.5"
              >
                {copy.hero.secondaryCta}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
              {copy.hero.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <aside className="glass-panel rounded-shell p-6">
            <p className="eyebrow text-xs">{copy.nav.planner.label}</p>
            <div className="mt-5 space-y-5">
              {plannerPreview.map((item) => (
                <div key={item.title}>
                  <h2 className="text-lg font-semibold text-sand">{item.title}</h2>
                  <p className="body-copy mt-2 text-sm">{item.body}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16">
        <div className="grid-shell grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <p className="eyebrow text-xs">{copy.promise.eyebrow}</p>
            <h2 className="display-type mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.96] text-sand">
              {copy.promise.title}
            </h2>
            <p className="body-copy mt-5 max-w-3xl text-lg">{copy.promise.lead}</p>
          </div>
          <div className="space-y-5">
            {copy.promise.items.map((item) => (
              <div key={item.title} className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
                <h3 className="text-lg font-semibold text-sand">{item.title}</h3>
                <p className="body-copy mt-2">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="grid-shell">
          <p className="eyebrow text-xs">{copy.guides.eyebrow}</p>
          <h2 className="display-type mt-4 text-[clamp(2.2rem,5vw,4rem)] leading-[0.96] text-sand">{copy.guides.title}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {copy.guides.cards.map((card) => (
              <Link
                key={card.href}
                href={`/${safeLocale}${card.href}`}
                className="glass-panel rounded-shell p-6 transition hover:-translate-y-1"
              >
                <p className="eyebrow text-xs">{card.label}</p>
                <h3 className="mt-4 text-xl font-semibold text-sand">{card.title}</h3>
                <p className="body-copy mt-3 text-sm">{card.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="grid-shell grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <p className="eyebrow text-xs">{copy.revenue.eyebrow}</p>
            <h2 className="display-type mt-4 text-[clamp(2.2rem,5vw,4rem)] leading-[0.96] text-sand">{copy.revenue.title}</h2>
            <p className="body-copy mt-5 max-w-3xl text-lg">{copy.revenue.lead}</p>
          </div>
          <ul className="prose-guide space-y-3">
            {copy.revenue.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="grid-shell glass-panel rounded-shell p-6 md:p-8">
          <p className="eyebrow text-xs">{copy.waitlist.eyebrow}</p>
          <h2 className="display-type mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[0.96] text-sand">{copy.waitlist.title}</h2>
          <p className="body-copy mt-4 max-w-3xl">{copy.waitlist.lead}</p>
          <LeadForm
            locale={safeLocale}
            pagePath={`/${safeLocale}`}
            originCountry="Other"
            plannerSummary={safeLocale === "en" ? "Homepage waitlist" : "首页留资"}
            planSnapshot={{
              originCountry: "Other",
              tripLengthBucket: "short",
              hasInternationalCard: "yes",
              budgetPreference: "balanced",
              connectivityNeed: "mixed",
              willingToBuyBeforeArrival: "yes",
            }}
          />
        </div>
      </section>
    </>
  );
}
