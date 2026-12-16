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

document.getElementById('search').addEventListener('input', loadProducts);
document.getElementById('category-filter').addEventListener('change', loadProducts);

loadCategories().then(loadProducts);