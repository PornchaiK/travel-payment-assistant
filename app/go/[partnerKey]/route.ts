import { NextResponse } from "next/server";
import { getPartner } from "@/lib/partners";
import { insertRecord } from "@/lib/supabase";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ partnerKey: string }> }
) {
  const { partnerKey } = await params;
  const partner = getPartner(partnerKey);

  if (!partner) {
    return NextResponse.redirect(new URL("/en", request.url));
  }

  const url = new URL(request.url);
  const locale = url.searchParams.get("locale") ?? "en";
  const pagePath = url.searchParams.get("pagePath") ?? "";
  const source = url.searchParams.get("source") ?? "";
  const originCountry = url.searchParams.get("originCountry");
  const tripLengthBucket = url.searchParams.get("tripLengthBucket");
  const selectedInterest = url.searchParams.get("selectedInterest") ?? partner.interest;

  const plannerContext = {
    originCountry: originCountry ?? undefined,
    tripLengthBucket: tripLengthBucket ?? undefined,
  };

  await insertRecord("partner_clicks", {
    partner_key: partner.key,
    locale,
    page_path: pagePath,
    planner_context: plannerContext,
    source,
    selected_interest: selectedInterest,
    created_at: new Date().toISOString(),
  });

  const redirectUrl = new URL(partner.url);
  redirectUrl.searchParams.set("utm_source", "thailand-arrival-assistant");
  redirectUrl.searchParams.set("utm_medium", "partner-referral");
  redirectUrl.searchParams.set("utm_campaign", partner.key);
  redirectUrl.searchParams.set("utm_content", source || "site");

  return NextResponse.redirect(redirectUrl);
}
