export const locales = ["en", "zh-cn"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const guideSlugs = ["how-to-pay", "best-esim", "airport-arrival"] as const;

export type GuideSlug = (typeof guideSlugs)[number];

export const originCountries = [
  "China",
  "India",
  "South Korea",
  "United Kingdom",
  "Germany",
  "Other",
] as const;

export const tripLengthBuckets = ["short", "mid", "long"] as const;

export const contactChannelTypes = ["email", "phone", "whatsapp", "line"] as const;

export const selectedInterests = ["general", "esim", "insurance", "transport"] as const;

export const analyticsEvents = [
  "page_view",
  "planner_started",
  "planner_completed",
  "lead_submitted",
  "partner_click",
] as const;
