const { test, expect } = require('../../fixtures/apiTest');
const { readJson } = require('../../utils/dataReader');
const { validateSchema } = require('../../utils/schemaValidator');
const env = require('../../config/env');

const cases = readJson('api/posts.json');

test.describe('Posts API (data-driven from data/api/posts.json)', () => {
  // HOOKS for the API suite
  test.beforeAll(() => console.log(`[API] running ${cases.length} data-driven cases against ${env.apiBaseUrl}`));
  test.afterAll(() => console.log('[API] suite finished'));

  for (const c of cases) {
    test(`${c.id} ${c.name}`, async ({ apiClient }) => {
      const res = await apiClient.send(c.method, c.endpoint, c.payload);

      // 1. status code
      expect(res.status, 'status code').toBe(c.expectedStatus);

      // 2. response time
      expect(res.timeMs, 'response time (ms)').toBeLessThan(env.maxApiResponseMs);

      // 3. headers
      for (const [name, value] of Object.entries(c.expectedHeaders || {})) {
        expect(res.headers[name], `header ${name}`).toContain(value);
      }

      // 4. body content
      if (c.expectedArrayLength !== undefined) {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body).toHaveLength(c.expectedArrayLength);
      }
      if (c.allItemsMatch) {
        for (const item of res.body) expect(item).toMatchObject(c.allItemsMatch);
      }
      if (c.expectedBody) {
        expect(res.body).toMatchObject(c.expectedBody);
      }

      // 5. JSON schema
      if (c.schema) {
        const target = c.schemaOn === 'array' ? res.body : [res.body];
        for (const item of target) {
          const { valid, errors } = validateSchema(c.schema, item);
          expect(valid, `schema errors: ${errors}`).toBe(true);
        }
      }
    });
  }
});
