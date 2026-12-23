const test = require('node:test');
const assert = require('node:assert');
const { calculateStock } = require('../src/stock');

test('valid case: returns remaining stock (quantity - sold)', () => {
  assert.strictEqual(calculateStock(50, 20), 30);
});

test('invalid case: throws when sold exceeds quantity', () => {
  assert.throws(() => calculateStock(10, 15), /sold cannot exceed quantity/);
});
