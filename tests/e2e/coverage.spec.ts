import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('menu：点击选择、禁用跳过与横纵向键盘导航', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#coverage' });

  const vertical = page.getByRole('navigation', { name: '纵向菜单' });
  const verticalHome = vertical.getByRole('menuitem', { name: '首页', exact: true });
  const verticalApps = vertical.getByRole('menuitem', { name: '应用', exact: true });
  const verticalSettings = vertical.getByRole('menuitem', { name: '设置', exact: true });
  await expect(verticalHome).toHaveAttribute('aria-current', 'true');
  await verticalApps.click();
  await expect(verticalApps).toHaveAttribute('aria-current', 'true');
  await expect(scope.locator('#cov-vertical-value')).toHaveText('apps');
  await expect(scope.locator('#cov-selected')).toHaveText('apps');
  await expect(scope.locator('#cov-select-count')).toHaveText('1');
  await verticalApps.click();
  await expect(scope.locator('#cov-select-count')).toHaveText('1');

  await verticalApps.focus();
  await page.keyboard.press('End');
  await expect(verticalSettings).toBeFocused();
  await page.keyboard.press('Home');
  await expect(verticalHome).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(verticalApps).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(verticalHome).toBeFocused();

  const horizontal = page.getByRole('navigation', { name: '横向菜单' });
  const horizontalHome = horizontal.getByRole('menuitem', { name: '首页', exact: true });
  const horizontalApps = horizontal.getByRole('menuitem', { name: '应用', exact: true });
  const horizontalSettings = horizontal.getByRole('menuitem', { name: '设置', exact: true });
  await horizontalHome.focus();
  await page.keyboard.press('ArrowRight');
  await expect(horizontalApps).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(horizontalHome).toBeFocused();
  await page.keyboard.press('End');
  await expect(horizontalSettings).toBeFocused();
  await page.keyboard.press('Home');
  await expect(horizontalHome).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(horizontalApps).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(horizontalHome).toBeFocused();

  const disabled = page.getByRole('navigation', { name: '禁用菜单' });
  const disabledItems = disabled.getByRole('menuitem');
  await expect(disabledItems).toHaveCount(4);
  await expect(disabled.getByRole('menuitem', { name: '账单', exact: true })).toBeDisabled();
  const disabledProfile = disabled.getByRole('menuitem', { name: '个人资料', exact: true });
  const disabledSecurity = disabled.getByRole('menuitem', { name: '安全设置', exact: true });
  await disabledProfile.focus();
  await page.keyboard.press('ArrowDown');
  await expect(disabledSecurity).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(disabledProfile).toBeFocused();

  await captureStep(page, testInfo, '02-keyboard', { selector: '#coverage' });
  expect(errors).toEqual([]);
});
