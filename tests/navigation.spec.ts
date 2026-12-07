
import { test, expect } from '@playwright/test';

test('GastroCore Lab deve carregar corretamente', async ({ page }) => {
  const response = await page.goto('/');

  expect(response).not.toBeNull();
  expect(response!.ok()).toBeTruthy();

  await expect(page).toHaveURL(/gastrocore/);

  await expect(page.locator('body')).not.toBeEmpty();
});
