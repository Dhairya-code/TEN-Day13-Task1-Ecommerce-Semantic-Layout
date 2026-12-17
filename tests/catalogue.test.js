import test from 'node:test';
import assert from 'node:assert/strict';
import { generateProducts, paginateProducts } from '../src/catalogueLogic.js';

test('generates 5,000 records and paginates 24 items', () => {
  const start = performance.now();
  const items = generateProducts(5000);
  const page1 = paginateProducts(items, 1, 24);
  const elapsed = performance.now() - start;
  assert.equal(items.length, 5000);
  assert.equal(page1.length, 24);
  assert.ok(elapsed < 500);
});

test('edge case: handles empty, negative, and wrong-type inputs', () => {
  assert.equal(generateProducts(0).length, 0);
  assert.equal(generateProducts(-5).length, 0);
  assert.equal(generateProducts('5000').length, 0);
  assert.equal(paginateProducts(null).length, 0);
});
