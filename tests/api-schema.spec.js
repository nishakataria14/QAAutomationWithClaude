const { test, expect } = require('@playwright/test');
const Ajv = require('ajv');

const postSchema = {
  type: 'object',
  required: ['userId', 'id', 'title', 'body'],
  properties: {
    userId: { type: 'integer' },
    id: { type: 'integer' },
    title: { type: 'string' },
    body: { type: 'string' },
  },
};

test('API: response matches JSON schema', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  const validate = new Ajv().compile(postSchema);
  expect(validate(await response.json()), JSON.stringify(validate.errors)).toBe(true);
});
