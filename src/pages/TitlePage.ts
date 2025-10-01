import { Page, expect } from '@playwright/test';

export class TitlePage {
  constructor(private readonly page: Page) {}

  private get LOCATORS() {
    return {
      title: this.page.getByTestId('hero__primary-text'),
      rating: this.page.getByTestId('hero-rating-bar__aggregate-rating'),
      year: this.page.locator('//section[@data-testid="hero-parent"]//li[@role="presentation"]//a[contains(@href,"dat")]'),
    } as const;
  }

  async expectTitleContainsExpectedText(expected: string) {
    const {title} = this.LOCATORS;
    await title.waitFor();
    await expect(title).toHaveText(new RegExp(expected, 'i'));
  }

  get title() { return this.LOCATORS.title; }
  get rating() { return this.LOCATORS.rating; }
  get year() { return this.LOCATORS.year; }
}