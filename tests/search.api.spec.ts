import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://api.practicesoftwaretesting.com';

test('SEARCH-01: returns products matching a search term', async ({ request }) => {
  const searchTerm = 'pliers';

  // Send GET request to the product search endpoint.
  const response = await request.get(`${API_BASE_URL}/products/search`, {
    params: { q: searchTerm },
  });

  // Verify the HTTP response.
  expect(response.status()).toBe(200);

  // Verify the relevant response body.
  const body = await response.json();

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(product.name.toLowerCase()).toContain(searchTerm.toLowerCase());
  }
});
