import { NextResponse } from "next/server";
import { plannerEventSchema } from "@/lib/schemas";
import { insertRecord } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = plannerEventSchema.parse(json);

    const result = await insertRecord("planner_events", {
      event_name: payload.eventName,
      locale: payload.locale,
      page_path: payload.pagePath,
      planner_context: payload.plannerContext ?? null,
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
        error: error instanceof Error ? error.message : "Unable to record event",
      },
      { status: 400 }
    );
  }
}
