import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { defaultLocale, locales, type Locale } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
  const copy = getLocaleCopy(safeLocale);

  return {
    title: copy.siteTitle,
    description: copy.siteDescription,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;

  return (
    <div className="shell-glow min-h-screen">
      <AnalyticsProvider locale={safeLocale} />
      <Header locale={safeLocale} />
      <main>{children}</main>
      <Footer locale={safeLocale} />
    </div>
  );
}
