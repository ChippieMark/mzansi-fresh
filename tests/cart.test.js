const test = require('node:test');
const assert = require('node:assert/strict');
const { updateQuantity } = require('../public/js/cart');

test('rejects negative quantities', () => {
    const cart = [
        { product_id: 1, quantity: 2 }
    ];

    updateQuantity(cart, 1, -3);

    assert.equal(cart[0].quantity, 2);
});

test('removes item when quantity is zero', () => {
    const cart = [
        { product_id: 1, quantity: 2 }
    ];

    updateQuantity(cart, 1, 0);

    assert.equal(cart.length, 0);
});

test('rejects decimal quantities', () => {
    const cart = [
        { product_id: 1, quantity: 2 }
    ];

    updateQuantity(cart, 1, 1.5);

    assert.equal(cart[0].quantity, 2);
});
test('limits quantity to 99', () => {
    const cart = [
        { product_id: 1, quantity: 2 }
    ];

    updateQuantity(cart, 1, 100);

    assert.equal(cart[0].quantity, 99);
});