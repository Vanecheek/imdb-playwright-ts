import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { TitlePage } from '../pages/TitlePage';
import { Top250Page } from '../pages/Top250Page';

export type App = {
  homePage: HomePage;
  resultsPage: SearchResultsPage;
  titlePage: TitlePage;
  top250Page: Top250Page;
};

export const test = base.extend<{ app: App }>({
  app: async ({ page }, use) => {
    const app: App = {
      homePage: new HomePage(page),
      resultsPage: new SearchResultsPage(page),
      titlePage: new TitlePage(page),
      top250Page: new Top250Page(page)
    };
    await use(app);
  }
});

export const expect = base.expect;