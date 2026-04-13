import { NextResponse } from "next/server";
import { insertRecord } from "@/lib/supabase";
import { leadSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = leadSchema.parse(json);
    const result = await insertRecord("leads", {
      name: payload.name,
      contact_channel_type: payload.contactChannelType,
      contact_channel_value: payload.contactChannelValue,
      locale: payload.locale,
      origin_country: payload.originCountry,
      selected_partner: payload.selectedPartner || null,
      selected_interest: payload.selectedInterest,
      page_path: payload.pagePath,
      planner_summary: payload.plannerSummary,
      plan_snapshot: payload.planSnapshot,
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      persisted: result.persisted,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unable to submit lead",
      },
      { status: 400 }
    );
  }
}
