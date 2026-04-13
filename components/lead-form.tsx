"use client";

import { useState } from "react";
import type { Locale } from "@/lib/constants";
import { getLocaleCopy } from "@/lib/copy";
import type { PlannerInput } from "@/lib/schemas";

type LeadFormProps = {
  locale: Locale;
  pagePath: string;
  originCountry: PlannerInput["originCountry"];
  plannerSummary: string;
  planSnapshot: PlannerInput;
  selectedPartner?: string;
  defaultInterest?: "general" | "esim" | "insurance" | "transport";
};

export function LeadForm({
  locale,
  pagePath,
  originCountry,
  plannerSummary,
  planSnapshot,
  selectedPartner = "",
  defaultInterest = "general",
}: LeadFormProps) {
  const copy = getLocaleCopy(locale).waitlist;
  const plannerCopy = getLocaleCopy(locale).planner;
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="mt-5 space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setStatus("");

        const formData = new FormData(event.currentTarget);
        const payload = {
          name: String(formData.get("name") || ""),
          contactChannelType: String(formData.get("contactChannelType") || ""),
          contactChannelValue: String(formData.get("contactChannelValue") || ""),
          selectedInterest: String(formData.get("selectedInterest") || defaultInterest),
          locale,
          originCountry,
          selectedPartner,
          pagePath,
          plannerSummary,
          planSnapshot,
        };

        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          setStatus(plannerCopy.leadSuccess);
          event.currentTarget.reset();
        } else {
          setStatus(plannerCopy.leadFailure);
        }

        setSubmitting(false);
      }}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <input
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sand outline-none ring-0 placeholder:text-slate-400"
          name="name"
          placeholder={copy.namePlaceholder}
          required
        />
        <select
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sand outline-none"
          name="contactChannelType"
          defaultValue={copy.channelOptions[0]?.value}
          required
        >
          {copy.channelOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <input
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sand outline-none placeholder:text-slate-400"
        name="contactChannelValue"
        placeholder={copy.contactPlaceholder}
        required
      />
      <select
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sand outline-none"
        name="selectedInterest"
        defaultValue={defaultInterest}
      >
        {copy.interestOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-brass to-coral px-6 font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:opacity-60"
      >
        {submitting ? "..." : plannerCopy.leadSubmit}
      </button>
      <p className="min-h-6 text-sm text-tide">{status}</p>
    </form>
  );
}
