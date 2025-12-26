import { test, expect } from '@playwright/test';

test('Guard: неавторизований не може зайти на /items/new, після логіну — може', async ({ page }) => {
  await page.goto('/items/new');


  await expect(page).toHaveURL(/\/login/);

  await page.evaluate(() => {
    localStorage.setItem('jwt_token', 'fake.header.payload');
  });

  await page.goto('/items/new');
  await expect(page).toHaveURL(/\/items\/new/);
});
