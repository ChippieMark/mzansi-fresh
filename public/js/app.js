async function loadProducts() {
    const container = document.getElementById('products');

    try {
        const response = await fetch('/api/products');

        if (!response.ok) {
            throw new Error('Failed to load products');
        }

        const products = await response.json();

        container.innerHTML = '';

        if (products.length === 0) {
            container.textContent = 'No products are currently available.';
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
            price.textContent = `R ${Number(product.price).toFixed(2)}`;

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
                    alert(`${product.product_name} selected!`);
                });

                card.appendChild(button);
            }

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.textContent = 'Sorry, we could not load the products. Please try again.';
    }
}

loadProducts();