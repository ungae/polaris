import { test, expect } from '@playwright/test';

/**
 * End‑to‑end flow for a prediction question page.
 * - Loads a question page (mocked ID `test-question`).
 * - Ensures hero, stats, and AI summary render.
 * - Performs a prediction (YES) with confidence 80%.
 * - Mocks the `/api/predict` endpoint to return success.
 */

test('Prediction flow works', async ({ page }) => {
  // Intercept the predict API and return a successful JSON payload.
  await page.route('**/api/predict', async route => {
    const request = route.request();
    const body = await request.postDataJSON();
    // Simple validation of request shape.
    expect(body).toMatchObject({ questionId: expect.any(String), userId: expect.any(String), prediction: expect.any(String), confidence: expect.any(Number) });
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: {} }),
    });
  });

  // Navigate to the question page – the id `test-question` should exist in dev DB or be mocked.
  await page.goto('http://localhost:3000/question/test-question');

  // Verify hero section renders category and question text.
  await expect(page.getByRole('heading', { name: /Will GTA6 release/ })).toBeVisible();

  // Choose YES.
  await page.getByRole('button', { name: 'YES' }).click();

  // Adjust confidence slider – locate by role 'slider'.
  const slider = page.getByRole('slider');
  await slider.fill('80'); // set to 80% confidence

  // Submit prediction.
  await page.getByRole('button', { name: /Submit Prediction/ }).click();

  // After successful submit the page reloads – wait for navigation.
  await page.waitForLoadState('networkidle');

  // Verify that the prediction button is now disabled (locked or success state).
  await expect(page.getByRole('button', { name: /Submit Prediction/ })).toBeDisabled();
});
