import { expect, type Locator, type Page } from "@playwright/test";

export class PeriodicChangePage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: /受電|定期変更/i });
  }

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async expectScreenReady(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }
}
