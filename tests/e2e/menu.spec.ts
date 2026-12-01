import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('menu：渲染、当前项与键盘导航', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const navigation = page.getByRole('navigation', { name: '主导航' });
  const menu = navigation.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(menu).toHaveAttribute('aria-orientation', 'vertical');
  const items = menu.getByRole('menuitem');
  await expect(items).toHaveCount(3);
  await expect(items.first()).toHaveAttribute('aria-current', 'true');

  await items.first().focus();
  await page.keyboard.press('ArrowDown');
  await expect(items.nth(1)).toBeFocused();
  await page.keyboard.press('End');
  await expect(items.nth(2)).toBeFocused();
  await page.keyboard.press('Home');
  await expect(items.first()).toBeFocused();
  await captureStep(page, testInfo, '02-keyboard');

  expect(errors).toEqual([]);
});
