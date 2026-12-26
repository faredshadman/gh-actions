import { expect, test } from "@playwright/test";

test("counter works in a real browser", async ({ page }) => {
  await page.goto("./");

  const button = page.getByRole("button", { name: "Count: 0" });

  await button.click();

  await expect(page.getByRole("button")).toHaveText("Count: 1");
});
