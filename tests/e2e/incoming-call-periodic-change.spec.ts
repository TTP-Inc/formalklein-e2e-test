import { test } from "@playwright/test";
import { PeriodicChangePage } from "../pages/periodicChangePage";

test.describe("受電・定期変更画面", () => {
  test.skip("画面が実装されたら表示確認を行う", async ({ page }) => {
    const periodicChangePage = new PeriodicChangePage(page);

    await periodicChangePage.goto();
    await periodicChangePage.expectScreenReady();
  });
});
