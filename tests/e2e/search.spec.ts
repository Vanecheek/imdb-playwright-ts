import { test } from '../../src/fixtures/test-fixture';

test.describe('@e2e Search and Validate Movie', () => {

  test('Search a movie and validate details title contains query', async ({ app }) => {
    const MOVIE = 'Inception';
    await app.homePage.open();
    await app.homePage.search(MOVIE);
    await app.resultsPage.openTitleByText(MOVIE);

    await app.titlePage.expectTitleContainsExpectedText(MOVIE);
  });
});