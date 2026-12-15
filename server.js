const express = require('express');
const path = require('path');
const db = require('./config/db');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/products', async (req, res) => {
    try {
        const [products] = await db.query(`
            SELECT
                p.product_id,
                p.product_name,
                p.price,
                p.unit,
                p.stock_quantity,
                c.category_name
            FROM products p
            JOIN categories c ON p.category_id = c.category_id
            WHERE p.is_active = TRUE
            ORDER BY c.category_name, p.product_name
        `);

        res.json(products);
    } catch (error) {
        console.error('Error loading products:', error);
        res.status(500).json({ error: 'Could not load products.' });
    }
});

app.listen(PORT, () => {
    console.log(`Mzansi Fresh is running at http://localhost:${PORT}`);
});