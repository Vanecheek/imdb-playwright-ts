import { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  private get LOCATORS() {
    return {
      searchInput: this.page.getByTestId('suggestion-search'),
      searchSubmit: this.page.getByTestId('suggestion-search'),
      menuButton: this.page.getByTestId('suggestion-search'),
      top250Link: this.page.getByTestId('suggestion-search'),
    } as const;
  }

  async open() {
    await this.page.goto('');
  }

  async search(title: string, submit = true) {
    const { searchInput } = this.LOCATORS;
    await searchInput.fill(title);
    if (submit) {
      await searchInput.press('Enter');
    }
  }

  async openTop250ViaMenu() {
    const { menuButton, top250Link } = this.LOCATORS;
    await menuButton.click();
    await top250Link.click();
  }
}