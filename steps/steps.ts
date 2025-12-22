import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { bddTest } from '@thinkwise/testwise';

export const test = bddTest;

const { Given, When, Then } = createBdd(test);

Given('I am on home page', async ({ page }) => {
  await page.logInWithCredentials('redacted', 'redacted');
  page.goto
});

When('I click link {string}', async ({ page }, testCaseId) => {
  await page.getByTestId(testCaseId).click();
});

Then('I see sublink text {string}', async ({ page }, text) => {
  await expect(page.getByTestId('listbar__orders__item__order__label')).toHaveText(text);
});