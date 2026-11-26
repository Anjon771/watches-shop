import test from 'node:test';
import assert from 'node:assert/strict';
import {
  categories,
  watches,
  filterAndSortWatches,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  buildCartSummary,
  validateCheckoutForm,
  createOrderSummary,
} from './store.js';

test('catalog contains 3 categories and 7 watches matching image assets', () => {
  assert.equal(categories.length, 3);
  assert.equal(watches.length, 7);
});

test('filterAndSortWatches filters by category, search query, and sorts cleanly', () => {
  const sports = filterAndSortWatches({ categoryId: 1 });
  assert.equal(sports.length, 3);
  assert.ok(sports.every((w) => w.category_id === 1));

  const search = filterAndSortWatches({ query: 'Rolex' });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, 5);

  const asc = filterAndSortWatches({ sort: 'price-asc' });
  assert.equal(asc[0].price, 180);
  assert.equal(asc[asc.length - 1].price, 3400);

  const desc = filterAndSortWatches({ sort: 'price-desc' });
  assert.equal(desc[0].price, 3400);
  assert.equal(desc[desc.length - 1].price, 180);
});

test('cart operations add, merge, update, remove, and compute totals accurately', () => {
  let cart = [];
  cart = addToCart(cart, 2, 2);
  assert.deepEqual(cart, [{ id: 2, quantity: 2 }]);

  cart = addToCart(cart, 2, 1);
  assert.deepEqual(cart, [{ id: 2, quantity: 3 }]);

  cart = addToCart(cart, 7, 1);
  let summary = buildCartSummary(cart);
  assert.equal(summary.itemCount, 4);
  assert.equal(summary.subTotal, 1850 * 3 + 180);
  assert.equal(summary.shipping, 6.9);
  assert.equal(summary.total, 5736.9);

  cart = updateCartQuantity(cart, 2, 1);
  summary = buildCartSummary(cart);
  assert.equal(summary.itemCount, 2);
  assert.equal(summary.subTotal, 2030);

  cart = removeFromCart(cart, 2);
  cart = removeFromCart(cart, 7);
  summary = buildCartSummary(cart);
  assert.equal(summary.itemCount, 0);
  assert.equal(summary.shipping, 0);
  assert.equal(summary.total, 0);
});

test('validateCheckoutForm rejects empty/invalid inputs and accepts valid details', () => {
  const invalid = validateCheckoutForm({
    fullName: '',
    email: 'not-an-email',
    phone: '12',
    address: '',
    city: '',
    postalCode: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.address);

  const valid = validateCheckoutForm({
    fullName: 'Elena Vance',
    email: 'elena@example.com',
    phone: '+1 555 234 5678',
    address: '420 Horology Way',
    city: 'Zurich',
    postalCode: '8001',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const summary = buildCartSummary([{ id: 7, quantity: 1 }]);
  const order = createOrderSummary({ summary, customer: valid.values });
  assert.match(order.orderNumber, /^WS-\d{4}$/);
  assert.equal(order.total, 186.9);
});
