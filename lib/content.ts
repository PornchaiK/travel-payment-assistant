import { readFile } from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import { cache } from "react";
import type { GuideSlug, Locale } from "@/lib/constants";

export type GuideFrontmatter = {
  title: string;
  description: string;
  locale: Locale;
  slug: GuideSlug;
  lastVerifiedAt: string;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  panelTitle: string;
  panelBody: string;
  panelPrimaryLabel: string;
  panelPrimaryHref: string;
  panelPrimaryText: string;
  panelSecondaryLabel: string;
  panelSecondaryHref: string;
  panelSecondaryText: string;
};

const guidePath = (locale: Locale, slug: GuideSlug) =>
  path.join(process.cwd(), "content", locale, "thailand", `${slug}.mdx`);

export const getGuideContent = cache(async (locale: Locale, slug: GuideSlug) => {
  const source = await readFile(guidePath(locale, slug), "utf8");
  const compiled = await compileMDX<GuideFrontmatter>({
    source,
    options: { parseFrontmatter: true },
  });

  return compiled;
});
