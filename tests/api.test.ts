import { describe, expect, it } from "vitest";
import { POST as postLead } from "@/app/api/leads/route";
import { POST as postEvent } from "@/app/api/events/route";
import { GET as goPartner } from "@/app/go/[partnerKey]/route";

describe("api routes", () => {
  it("accepts a valid lead payload", async () => {
    const response = await postLead(
      new Request("http://localhost/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Alex",
          contactChannelType: "email",
          contactChannelValue: "alex@example.com",
          locale: "en",
          originCountry: "China",
          selectedInterest: "esim",
          selectedPartner: "airalo-thailand-esim",
          pagePath: "/en/thailand/plan",
          plannerSummary: "China traveler · 6 to 10 days · has card",
          planSnapshot: {
            originCountry: "China",
            tripLengthBucket: "mid",
            hasInternationalCard: "yes",
            budgetPreference: "balanced",
            connectivityNeed: "mixed",
            willingToBuyBeforeArrival: "yes",
          },
        }),
      })
    );

    expect(response.status).toBe(200);
  });

  it("rejects an invalid event payload", async () => {
    const response = await postEvent(
      new Request("http://localhost/api/events", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          eventName: "unknown",
          locale: "en",
          pagePath: "/en",
        }),
      })
    );

    expect(response.status).toBe(400);
  });

  it("redirects partner routes to the destination URL", async () => {
    const response = await goPartner(
      new Request("http://localhost/go/airalo-thailand-esim?locale=en&pagePath=%2Fen%2Fthailand%2Fplan"),
      {
        params: Promise.resolve({ partnerKey: "airalo-thailand-esim" }),
      }
    );

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toContain("airalo.com");
  });
});
