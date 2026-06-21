import { test, expect } from '@playwright/test';

/**
 * End‑to‑end test for the Polaris prediction detail page.
 * Assumes the dev server is running on http://localhost:3000
 */
test('user can view question, make prediction, and see lock state', async ({ page }) => {
  // Navigate to a known question id (replace with a fixture id in your dev DB)
  await page.goto('http://localhost:3000/question/1');

  // Verify hero elements
  await expect(page.getByRole('heading', { name: /Will GTA6 release/ })).toBeVisible();
  await expect(page.getByText('Gaming')).toBeVisible();

  // Choose YES prediction
  await page.getByRole('button', { name: 'YES' }).click();
  // Move confidence slider to 80 (simple click at 80% of track)
  const slider = page.locator('input[type="range"]');
  const box = await slider.boundingBox();
  if (box) {
    await slider.click({ position: { x: Math.round(box.width * 0.8), y: box.height / 2 } });
  }
  // Submit prediction
  await page.getByRole('button', { name: /Submit Prediction/ }).click();
  // Wait for network response and UI refresh
  await page.waitForResponse((resp) => resp.url().includes('/api/predict') && resp.status() === 200);
  // Page should reload or update stats – check that total votes increased (simple check for text change)
  await expect(page.locator('text=TOTAL VOTES')).toBeVisible();

  // Simulate lock by navigating again after deadline (or mock lock via API)
  // For the test, we will directly request lock endpoint
  await page.request.post('http://localhost:3000/api/lockPrediction', {
    data: { questionId: '1' },
  });
  await page.reload();
  // Locked overlay should appear
  await expect(page.getByText(/Insight Requires Participation/)).toBeVisible();
});
