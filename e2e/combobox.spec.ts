import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('navigates and selects a color with the keyboard', async ({ page }) => {
  const input = page.getByRole('combobox', { name: 'Search colors' });
  const oceanBlue = page.getByRole('option', { name: 'Ocean Blue' });
  const coral = page.getByRole('option', { name: 'Coral' });

  await input.focus();
  await page.keyboard.press('ArrowDown');

  const oceanBlueId = await oceanBlue.getAttribute('id');
  expect(oceanBlueId).not.toBeNull();
  await expect(input).toHaveAttribute('aria-activedescendant', oceanBlueId ?? '');

  await page.keyboard.press('ArrowDown');

  const coralId = await coral.getAttribute('id');
  expect(coralId).not.toBeNull();
  await expect(input).toHaveAttribute('aria-activedescendant', coralId ?? '');

  await page.keyboard.press('Enter');

  await expect(input).toBeFocused();
  await expect(page.getByText('Selected color: Coral', { exact: true })).toBeVisible();
});
