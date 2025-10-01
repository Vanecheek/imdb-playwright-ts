import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/test-fixture';

test.describe('@e2e Top 250', () => {
  test('Open first Top-250 movie and validate basics', async ({ app }) => {
    await app.top250Page.open();
    await app.top250Page.openFirstMovie();

    await expect(app.titlePage.title).toBeVisible();
    await expect(app.titlePage.rating.first()).toBeVisible();
    await expect(app.titlePage.year).toBeVisible();
  });
});