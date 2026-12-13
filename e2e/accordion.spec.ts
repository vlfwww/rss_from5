import { expect, test } from '@playwright/test';

const compositionTitle = 'Compound Composition & Shared Context';
const accessibilityTitle = 'ARIA Semantics & Keyboard-First Navigation';
const stateOwnershipTitle = 'Single Source of Truth in State Ownership';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('navigates and switches Accordion panels with the keyboard', async ({ page }) => {
  const compositionTrigger = page.getByRole('button', { name: compositionTitle });
  const accessibilityTrigger = page.getByRole('button', { name: accessibilityTitle });
  const stateOwnershipTrigger = page.getByRole('button', { name: stateOwnershipTitle });

  await compositionTrigger.focus();
  await page.keyboard.press('ArrowDown');

  await expect(accessibilityTrigger).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(accessibilityTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: accessibilityTitle })).toBeVisible();

  await page.keyboard.press('ArrowDown');

  await expect(stateOwnershipTrigger).toBeFocused();
  await page.keyboard.press('Space');

  await expect(stateOwnershipTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: stateOwnershipTitle })).toBeVisible();
});
