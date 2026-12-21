function validateCartQuantity(cart, productId, quantity) {
    const item = cart.find(item => item.product_id === productId);

    if (!item) return;

    if (!Number.isInteger(quantity) || quantity < 0) {
        return;
    }

    if (quantity === 0) {
        const index = cart.indexOf(item);
        cart.splice(index, 1);
        return;
    }

    item.quantity = Math.min(99, quantity);
}

if (typeof module !== 'undefined') {
    module.exports = { updateQuantity: validateCartQuantity };
}

if (typeof window !== 'undefined') {
    window.updateCartQuantity = validateCartQuantity;
}