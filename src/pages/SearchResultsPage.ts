import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
  constructor(private readonly page: Page) {}

  private get LOCATORS() {
    return {
      byTitleSearchResults: this.page.locator('[class*="find-result-item find-title-result"]'),
    } as const;
  }

  async openTitleByText(title: string) {
    const { byTitleSearchResults } = this.LOCATORS;
    const firstTitleResult = byTitleSearchResults.filter({ hasText: title }).first().locator('a');
    await firstTitleResult.click();
  }


  async openFirstTitleResult() {
    const { byTitleSearchResults } = this.LOCATORS;
    const firstResult = byTitleSearchResults.first();
    await firstResult.click();
  }
}