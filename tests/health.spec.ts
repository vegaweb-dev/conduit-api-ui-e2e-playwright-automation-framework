import { test, expect } from '@playwright/test';

test('healthcheck - API de Conduit responde en /api/tags', async ({ request }) => {
  const apiUrl = process.env.API_URL ?? 'http://localhost:3001/api';
  const response = await request.get(`${apiUrl}/tags`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.tags)).toBe(true);
});