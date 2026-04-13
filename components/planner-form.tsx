"use client";

import { useMemo, useState } from "react";
import { TrackedLink } from "@/components/tracked-link";
import { LeadForm } from "@/components/lead-form";
import type { Locale } from "@/lib/constants";
import { originCountries } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";
import { buildPlan, buildPlannerSummary } from "@/lib/recommendations";
import type { PlannerInput } from "@/lib/schemas";
import { trackClientEvent } from "@/components/analytics-provider";

const defaultValue: PlannerInput = {
  originCountry: "Other",
  tripLengthBucket: "short",
  hasInternationalCard: "yes",
  budgetPreference: "balanced",
  connectivityNeed: "mixed",
  willingToBuyBeforeArrival: "yes",
};

const radioOptionValues = {
  tripLengthBucket: ["short", "mid", "long"] as const,
  hasInternationalCard: ["yes", "no"] as const,
  budgetPreference: ["budget", "balanced", "convenience"] as const,
  connectivityNeed: ["light", "mixed", "heavy"] as const,
  willingToBuyBeforeArrival: ["yes", "no"] as const,
};

export function PlannerForm({ locale }: { locale: Locale }) {
  const copy = getLocaleCopy(locale).planner;
  const [input, setInput] = useState<PlannerInput>(defaultValue);
  const [status, setStatus] = useState(copy.statusReady);
  const [hasStarted, setHasStarted] = useState(false);
  const [generated, setGenerated] = useState(false);

  const plan = useMemo(() => buildPlan(locale, input), [input, locale]);
  const plannerSummary = useMemo(() => buildPlannerSummary(locale, input), [input, locale]);

  const pagePath = `/${locale}/thailand/plan`;

  const update = <K extends keyof PlannerInput>(key: K, value: PlannerInput[K]) => {
    const nextInput = { ...input, [key]: value };
    setInput(nextInput);
    if (!hasStarted) {
      setHasStarted(true);
      trackClientEvent({
        eventName: "planner_started",
        locale,
        pagePath,
        plannerContext: nextInput,
      });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <section className="glass-panel rounded-shell p-6 lg:sticky lg:top-24 lg:h-fit">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-sand">{copy.fields.originCountry}</label>
            <select
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sand outline-none"
              value={input.originCountry}
              onChange={(event) => update("originCountry", event.target.value as PlannerInput["originCountry"])}
            >
              {originCountries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          {(
            [
              ["tripLengthBucket", copy.fields.tripLength],
              ["hasInternationalCard", copy.fields.hasInternationalCard],
              ["budgetPreference", copy.fields.budgetPreference],
              ["connectivityNeed", copy.fields.connectivityNeed],
              ["willingToBuyBeforeArrival", copy.fields.buyBeforeArrival],
            ] as const
          ).map(([fieldKey, label]) => (
            <fieldset key={fieldKey} className="space-y-3">
              <legend className="text-sm font-semibold text-sand">{label}</legend>
              <div className="grid gap-3">
                {radioOptionValues[fieldKey].map((value, index) => {
                  const option = copy.optionCopy[fieldKey][index];
                  return (
                    <label
                      key={value}
                      className="flex gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20"
                    >
                      <input
                        type="radio"
                        className="mt-1"
                        checked={input[fieldKey] === value}
                        onChange={() => update(fieldKey, value)}
                      />
                      <span className="block">
                        <strong className="block text-sm text-sand">{option.title}</strong>
                        <span className="block text-sm text-slate-300">{option.body}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-brass to-coral px-6 font-semibold text-slate-950 transition hover:-translate-y-0.5"
              onClick={() => {
                setGenerated(true);
                setStatus(copy.statusGenerated);
                trackClientEvent({
                  eventName: "planner_completed",
                  locale,
                  pagePath,
                  plannerContext: input,
                });
              }}
            >
              {copy.submit}
            </button>
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 px-6 text-sand transition hover:-translate-y-0.5"
              onClick={() => {
                setInput(defaultValue);
                setGenerated(false);
                setStatus(copy.statusReady);
              }}
            >
              {copy.reset}
            </button>
          </div>
          <p className="min-h-6 text-sm text-tide">{status}</p>
        </div>
      </section>

      <section className="glass-panel rounded-shell border border-white/10 p-6">
        {!generated ? (
          <div className="grid min-h-[24rem] place-items-center text-center">
            <div className="max-w-md space-y-3">
              <p className="eyebrow text-xs">{copy.heroEyebrow}</p>
              <h2 className="display-type text-3xl leading-none text-sand">{copy.title}</h2>
              <p className="body-copy">{copy.statusReady}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span>
                {plan.updatedLabel}: {plan.lastVerifiedAt}
              </span>
              <span>
                {copy.resultLabels.planFor}: {input.originCountry} · {plan.contextLabel}
              </span>
            </div>

            <div className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
              <p className="eyebrow text-xs">{plan.titles.primary}</p>
              <h3 className="display-type mt-3 text-2xl leading-tight text-sand">{plan.primaryPaymentMethod}</h3>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{plan.titles.backup}</p>
              <p className="body-copy mt-3">{plan.backupPaymentMethod}</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{plan.titles.sim}</p>
              <p className="body-copy mt-3">{plan.simRecommendation}</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{plan.titles.checklist}</p>
              <ul className="prose-guide mt-3">
                {plan.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{plan.titles.transport}</p>
              <p className="body-copy mt-3">{plan.transportRecommendation}</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{copy.resultLabels.trustNote}</p>
              <p className="body-copy mt-3">{plan.trustNote}</p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{copy.resultLabels.partnerActions}</p>
              <div className="mt-4 grid gap-3">
                {plan.partnerCtas.map((partner) => {
                  const href = `/go/${partner.key}?locale=${locale}&source=planner&pagePath=${encodeURIComponent(pagePath)}&originCountry=${encodeURIComponent(input.originCountry)}&tripLengthBucket=${encodeURIComponent(input.tripLengthBucket)}&selectedInterest=${encodeURIComponent(partner.interest)}`;
                  return (
                    <TrackedLink
                      key={partner.key}
                      href={href}
                      locale={locale}
                      pagePath={pagePath}
                      plannerContext={input}
                      className="flex items-start justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20"
                    >
                      <span className="block">
                        <strong className="block text-sand">{partner.title}</strong>
                        <span className="mt-1 block text-sm text-slate-300">{partner.description}</span>
                      </span>
                      <span className="shrink-0 text-sm font-medium text-brass">{partner.cta}</span>
                    </TrackedLink>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="eyebrow text-xs">{copy.leadTitle}</p>
              <p className="body-copy mt-3">{copy.leadBody}</p>
              <LeadForm
                locale={locale}
                pagePath={pagePath}
                originCountry={input.originCountry}
                plannerSummary={plannerSummary}
                planSnapshot={input}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
