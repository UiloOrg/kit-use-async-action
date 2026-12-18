import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('useAsyncAction · 覆盖 loading、并发、异常与回调', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#async-block-loading')).toHaveText('idle');
  await captureStep(page, testInfo, '01-entry', { selector: '#async-block-run', kind: 'focus' });

  await page.locator('#async-block-run').click();
  await expect(page.locator('#async-block-loading')).toHaveText('loading');
  await expect(page.locator('#async-block-calls')).toHaveText('1');
  await page.locator('#async-block-run').click();
  await expect(page.locator('#async-block-blocked')).toHaveText('1');
  await expect(page.locator('#async-block-calls')).toHaveText('1');
  await page.locator('#async-block-resolve').click();
  await expect(page.locator('#async-block-loading')).toHaveText('idle');
  await expect(page.locator('#async-block-result')).toHaveText('resolved:ok');

  await page.locator('#async-parallel-a').click();
  await page.locator('#async-parallel-b').click();
  await expect(page.locator('#async-parallel-calls')).toHaveText('2');
  await expect(page.locator('#async-parallel-loading')).toHaveText('loading');
  await page.locator('#async-parallel-resolve').click();
  await expect(page.locator('#async-parallel-result')).toHaveText('A,B');
  await expect(page.locator('#async-parallel-loading')).toHaveText('idle');

  await page.locator('#async-error-run').click();
  await expect(page.locator('#async-error-message')).toHaveText('boom');
  await expect(page.locator('#async-error-loading')).toHaveText('idle');

  await page.locator('#async-handled-run').click();
  await expect(page.locator('#async-handled-error')).toHaveText('handled');
  await expect(page.locator('#async-handled-result')).toHaveText('undefined');
  await expect(page.locator('#async-handled-loading')).toHaveText('idle');

  await page.locator('#async-args-run').click();
  await expect(page.locator('#async-result')).toHaveText('7-x');
  await captureStep(page, testInfo, '02-result', { selector: '#async-args', kind: 'after' });

  expect(errors).toEqual([]);
});
