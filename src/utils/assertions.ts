import { expect, Locator } from '@playwright/test';

export async function expectVisible(el: Locator, msg?: string) {
  await expect(el, msg ?? 'Expected element to be visible').toBeVisible();
}

export async function expectText(el: Locator, re: RegExp, msg?: string) {
  await expect(el, msg ?? `Expected text to match ${re}`).toHaveText(re);
}