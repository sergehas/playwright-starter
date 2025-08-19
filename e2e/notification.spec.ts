import { expect, test } from "@playwright/test";
import { describe } from "node:test";

describe("Notification display", () => {
  test("add notifications in notification center", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Toggle demo" }).click();
    await page.getByRole("link", { name: "demo-notif" }).click();
    await page.getByRole("button", { name: "ADD", exact: true }).click();
    await expect(page.getByRole("button").filter({ hasText: "notifications1" })).toBeVisible();
    await page.getByRole("switch", { name: "show" }).click();
    await page.getByRole("button", { name: "ADD", exact: true }).click();
    await page.getByRole("button", { name: "ADD", exact: true }).click();
    await page.getByRole("button", { name: "ADD", exact: true }).click();
    await page.getByRole("button").filter({ hasText: "notifications4" }).click();
    await expect(page.locator("app-notification-center").getByText("info").nth(4)).toBeVisible();
  });
});
