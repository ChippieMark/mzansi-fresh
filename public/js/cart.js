function validateCartQuantity(cart, productId, quantity) {
    const cartItem = cart.find(
    entry => entry.product_id === productId
);

    if (!cartItem) return;

    if (!Number.isInteger(quantity) || quantity < 0) {
        return;
    }

    if (quantity === 0) {
        const index = cart.indexOf(cartItem);
        cart.splice(index, 1);
        return;
    }

    cartItem.quantity = Math.min(99, quantity);
}

if (typeof module !== 'undefined') {
    module.exports = { updateQuantity: validateCartQuantity };
}

if (typeof window !== 'undefined') {
    window.updateCartQuantity = validateCartQuantity;
}