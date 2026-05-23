import { test, expect } from '@playwright/test';

test('deve carregar a aplicacao', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/money tracker/i);
});
