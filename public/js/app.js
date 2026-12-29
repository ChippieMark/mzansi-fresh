let cart = [];

function priceToCents(price) {
    const parts = String(price).split('.');
    const whole = Number(parts[0]);
    const decimal = Number((parts[1] || '0').padEnd(2, '0').slice(0, 2));

    return whole * 100 + decimal;
}

function formatMoney(cents) {
    return (cents / 100).toFixed(2);
}

function calculateCartTotals() {
    const subtotalCents = cart.reduce(
        (total, item) => total + (item.priceCents * item.quantity),
        0
    );

    const vatCents = Math.floor((subtotalCents * 15 + 50) / 100);
    const totalCents = subtotalCents + vatCents;

    return { subtotalCents, vatCents, totalCents };
}

function saveCart() {
    localStorage.setItem('mzansiCart', JSON.stringify(cart));
} 

function updateCartDisplay() {
    saveCart();
    renderCart();
}

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem('mzansiCart'));

        if (Array.isArray(savedCart)) {
            cart = savedCart;
        }
    } catch (error) {
        cart = [];
    }

    renderCart();
}

function addToCart(product) {
    const existingItem = cart.find(
        item => item.product_id === product.product_id
    );

    if (existingItem) {
        if (existingItem.quantity < 99) {
            existingItem.quantity++;
        }
    } else {
        cart.push({
            product_id: product.product_id,
            product_name: product.product_name,
            priceCents: priceToCents(product.price),
            unit: product.unit,
            quantity: 1
        });
    }

    updateCartDisplay();
}

function updateQuantity(productId, quantity) {
    window.updateCartQuantity(cart, productId, quantity);

    updateCartDisplay();

}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product_id !== productId);

    updateCartDisplay();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('cart-subtotal');
    const vatElement = document.getElementById('cart-vat');
    const totalElement = document.getElementById('cart-total');

    container.innerHTML = '';


    if (cart.length === 0) {
        container.textContent = 'Your cart is empty.';
    }

    cart.forEach(item => {
        const lineTotal = item.priceCents * item.quantity;
        

        const row = document.createElement('div');
        row.className = 'cart-item';

        const details = document.createElement('div');
        details.textContent =
            `${item.product_name} - R ${formatMoney(lineTotal)}`;

        const quantityControls = document.createElement('div');
        quantityControls.className = 'cart-quantity';

        const quantityInput = document.createElement('input');
        quantityInput.type = 'number';
        quantityInput.min = '1';
        quantityInput.max = '99';
        quantityInput.value = item.quantity;
        quantityInput.setAttribute('aria-label', `Quantity for ${item.product_name}`);

        quantityInput.addEventListener('change', () => {
            updateQuantity(
                item.product_id,
                Number(quantityInput.value)
            );
        });

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';

        removeButton.addEventListener('click', () => {
            removeFromCart(item.product_id);
        });

        quantityControls.append(quantityInput, removeButton);
        row.append(details, quantityControls);
        container.appendChild(row);
    });

    const { subtotalCents, vatCents, totalCents } = calculateCartTotals();

    subtotalElement.textContent = formatMoney(subtotalCents);
    vatElement.textContent = formatMoney(vatCents);
    totalElement.textContent = formatMoney(totalCents);
}

async function loadCategories() {
    const categoryFilter = document.getElementById('category-filter');

    try {
        const response = await fetch('/api/categories');

        if (!response.ok) {
            throw new Error('Failed to load categories');
        }

        const categories = await response.json();

        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.category_id;
            option.textContent = category.category_name;
            categoryFilter.appendChild(option);
        });

    } catch (error) {
        console.error(error);
    }
}

async function loadProducts() {
    const container = document.getElementById('products');
    const search = document.getElementById('search').value.trim();
    const category = document.getElementById('category-filter').value;

    try {
        const params = new URLSearchParams();

        if (search) {
            params.append('search', search);
        }

        if (category) {
            params.append('category', category);
        }

        const response = await fetch(`/api/products?${params.toString()}`);

        if (!response.ok) {
            throw new Error('Failed to load products');
        }

        const products = await response.json();

        container.innerHTML = '';

        if (products.length === 0) {
            container.textContent = 'No products match your search or category.';
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';

            const name = document.createElement('h3');
            name.textContent = product.product_name;

            const category = document.createElement('p');
            category.className = 'product-category';
            category.textContent = product.category_name;

            const price = document.createElement('p');
            price.className = 'product-price';
            price.textContent = `R ${formatMoney(priceToCents(product.price))}`;

            const unit = document.createElement('p');
            unit.className = 'product-unit';
            unit.textContent = product.unit;

            card.append(name, category, price, unit);

            if (product.stock_quantity <= 0) {
                const soldOut = document.createElement('p');
                soldOut.className = 'sold-out';
                soldOut.textContent = 'Sold out';

                card.appendChild(soldOut);
            } else {
                const button = document.createElement('button');
                button.textContent = 'Add to cart';

                button.addEventListener('click', () => {
                    addToCart(product);
                });

                card.appendChild(button);
            }

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.textContent =
            'Sorry, we could not load the products. Please try again.';
    }
}

document.getElementById('search').addEventListener('input', loadProducts);
document.getElementById('category-filter').addEventListener('change', loadProducts);
const deliveryDateInput = document.getElementById('delivery-date');
const deliverySlotSelect = document.getElementById('delivery-slot');

// Prevent customers from selecting past dates.
const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Johannesburg'
}).format(new Date());

deliveryDateInput.min = today;

async function loadDeliverySlots() {
    const date = deliveryDateInput.value;

    deliverySlotSelect.innerHTML =
        '<option value="">Choose a delivery slot</option>';

    if (!date) return;

    try {
        const response = await fetch(
            `/api/delivery-slots?date=${encodeURIComponent(date)}`
        );

        const slots = await response.json();

        if (!response.ok) {
            throw new Error('Could not load delivery slots.');
        }

        if (slots.length === 0) {
            deliverySlotSelect.innerHTML =
                '<option value="">No available slots for this date</option>';
            return;
        }

        slots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot;
            option.textContent = slot;
            deliverySlotSelect.appendChild(option);
        });

    } catch (error) {
        deliverySlotSelect.innerHTML =
            '<option value="">Could not load slots. Please try again.</option>';
    }
}

deliveryDateInput.addEventListener('change', loadDeliverySlots);
loadCart();
loadCategories().then(loadProducts);
document.getElementById('checkout-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const message = document.getElementById('checkout-message');
    const submitButton = event.target.querySelector('button[type="submit"]');

    if (cart.length === 0) {
        message.textContent = 'Your cart is empty. Please add products first.';
        return;
    }

    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('delivery-address').value.trim();
const deliveryDate = deliveryDateInput.value;
const deliverySlot = deliverySlotSelect.value;
if (!deliveryDate || !deliverySlot) {
    message.textContent = 'Please select a delivery date and time slot.';
    return;
}
    const items = cart.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity
    }));

    submitButton.disabled = true;
    message.textContent = 'Placing your order...';

    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
    name,
    phone,
    address,
    deliveryDate,
    deliverySlot,
    items
})
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Could not place your order.');
        }

        cart = [];
        localStorage.removeItem('mzansiCart');
        renderCart();

        event.target.reset();

        message.textContent =
            `Thank you! Your order was placed successfully. Your order number is #${result.orderId}.`;

    } catch (error) {
        message.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
});