import { Page } from '@playwright/test';

export class Top250Page {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/chart/top');
  }

  private get LOCATORS() {
    return {
      top250MoviesTitles: this.page.locator('[class*="ipc-title-link-no-icon"]'),
      titleH1: this.page,
      rating: this.page,
      year: this.page,
    } as const;
  }

  async openFirstMovie() {
    const { top250MoviesTitles } = this.LOCATORS;
    const firstTitle = top250MoviesTitles.first().locator('a');
    await firstTitle.click();
  }

  get title() { return this.LOCATORS.titleH1; }
  get rating() { return this.LOCATORS.rating; }
  get year() { return this.LOCATORS.year; }
}