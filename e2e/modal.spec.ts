import { test, expect, type Page } from '@playwright/test';

const triggerName = 'Open long dialog';
const dialogName = 'Session terms and parameters';

async function openWithKeyboard(page: Page) {
  const trigger = page.getByRole('button', { name: triggerName });

  await trigger.focus();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('dialog', { name: dialogName })).toBeVisible();
  return trigger;
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('opens from the keyboard and focuses the first dialog control', async ({ page }) => {
  await openWithKeyboard(page);

  await expect(page.getByRole('combobox', { name: /Verification mode/iu })).toBeFocused();
});

test('wraps Tab and Shift+Tab between the first and last dialog controls', async ({ page }) => {
  await openWithKeyboard(page);

  const select = page.getByRole('combobox', { name: /Verification mode/iu });
  const closeButton = page.getByRole('button', { name: 'Close' });

  await expect(select).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(closeButton).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(select).toBeFocused();
});

test('closes with Escape and returns focus to the trigger', async ({ page }) => {
  const trigger = await openWithKeyboard(page);

  await page.keyboard.press('Escape');

  await expect(page.getByRole('dialog', { name: dialogName })).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('closes on an outside pointer event and returns focus to the trigger', async ({ page }) => {
  const trigger = await openWithKeyboard(page);

  await page.mouse.click(10, 10);

  await expect(page.getByRole('dialog', { name: dialogName })).toBeHidden();
  await expect(trigger).toBeFocused();
});
