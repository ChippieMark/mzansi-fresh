const express = require('express');
const path = require('path');
const db = require('./config/db');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/categories', async (req, res) => {
    try {
        const [categories] = await db.query(`
            SELECT category_id, category_name
            FROM categories
            ORDER BY category_name
        `);

        res.json(categories);
    } catch (error) {
        console.error('Error loading categories:', error);
        res.status(500).json({ error: 'Could not load categories.' });
    }
});

app.get('/api/products', async (req, res) => {
    try {
        const { search, category } = req.query;

        let sql = `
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
        `;

        const params = [];

        if (search) {
            sql += ' AND LOWER(p.product_name) LIKE LOWER(?)';
            params.push(`%${search}%`);
        }

        if (category && /^\d+$/.test(category)) {
            sql += ' AND p.category_id = ?';
            params.push(Number(category));
        }

        sql += ' ORDER BY c.category_name, p.product_name';

        const [products] = await db.query(sql, params);

        res.json(products);
    } catch (error) {
        console.error('Error loading products:', error);
        res.status(500).json({ error: 'Could not load products.' });
    }
});

app.listen(PORT, () => {
    console.log(`Mzansi Fresh is running at http://localhost:${PORT}`);
});