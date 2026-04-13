import { expect, test } from "@playwright/test";

test("planner generates a recommendation and shows the lead form", async ({ page }) => {
  await page.goto("/en/thailand/plan");
  await page.getByRole("button", { name: "Build my plan" }).click();

  await expect(page.getByText("Best way to pay in Thailand")).toBeVisible();
  await expect(page.getByText("Save this direction and let us follow up")).toBeVisible();
});
