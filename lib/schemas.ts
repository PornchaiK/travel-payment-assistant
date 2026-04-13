import { z } from "zod";
import { analyticsEvents, contactChannelTypes, locales, originCountries, selectedInterests, tripLengthBuckets } from "@/lib/constants";

export const plannerInputSchema = z.object({
  originCountry: z.enum(originCountries),
  tripLengthBucket: z.enum(tripLengthBuckets),
  hasInternationalCard: z.enum(["yes", "no"]),
  budgetPreference: z.enum(["budget", "balanced", "convenience"]),
  connectivityNeed: z.enum(["light", "mixed", "heavy"]),
  willingToBuyBeforeArrival: z.enum(["yes", "no"]),
});

export type PlannerInput = z.infer<typeof plannerInputSchema>;

export const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  contactChannelType: z.enum(contactChannelTypes),
  contactChannelValue: z.string().trim().min(1).max(160),
  locale: z.enum(locales),
  originCountry: z.enum(originCountries),
  selectedInterest: z.enum(selectedInterests),
  selectedPartner: z.string().trim().max(120).optional().or(z.literal("")),
  pagePath: z.string().trim().min(1).max(240),
  plannerSummary: z.string().trim().min(1).max(500),
  planSnapshot: plannerInputSchema,
});

export type LeadInput = z.infer<typeof leadSchema>;

export const plannerEventSchema = z.object({
  eventName: z.enum(analyticsEvents),
  locale: z.enum(locales),
  pagePath: z.string().trim().min(1).max(240),
  plannerContext: plannerInputSchema.partial().optional(),
});

export type PlannerEventInput = z.infer<typeof plannerEventSchema>;
