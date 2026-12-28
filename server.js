require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is missing from the .env file.');
}

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60
    }
}));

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
app.post('/api/orders', async (req, res) => {
    const { name, phone, address, items } = req.body;

    if (
        typeof name !== 'string' ||
        typeof phone !== 'string' ||
        typeof address !== 'string' ||
        !name.trim() ||
        !phone.trim() ||
        !address.trim() ||
        !Array.isArray(items) ||
        items.length === 0 ||
        items.length > 100
    ) {
        return res.status(400).json({
            error: 'Please provide valid customer details and cart items.'
        });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const nameParts = name.trim().split(/\s+/);

        if (nameParts.length < 2 || phone.trim().length < 10 || address.trim().length < 5) {
            throw new Error('Please enter your full name, a valid cellphone number and delivery address.');
        }

        const [customerResult] = await connection.query(
            `INSERT INTO customers
             (first_name, last_name, phone, delivery_address)
             VALUES (?, ?, ?, ?)`,
            [
                nameParts[0],
                nameParts.slice(1).join(' '),
                phone.trim(),
                address.trim()
            ]
        );

        const [orderResult] = await connection.query(
            `INSERT INTO orders (customer_id, order_status)
             VALUES (?, 'Pending')`,
            [customerResult.insertId]
        );

        const orderId = orderResult.insertId;

        for (const item of items) {
            const productId = Number(item.product_id);
            const quantity = Number(item.quantity);

            if (
                !Number.isInteger(productId) ||
                productId <= 0 ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 99
            ) {
                throw new Error('Your cart contains an invalid product or quantity.');
            }

            const [products] = await connection.query(
                `SELECT product_id, price, stock_quantity
                 FROM products
                 WHERE product_id = ? AND is_active = TRUE
                 FOR UPDATE`,
                [productId]
            );

            if (products.length === 0) {
                throw new Error('One of the products in your cart is no longer available.');
            }

            const product = products[0];

            if (product.stock_quantity < quantity) {
                throw new Error('Sorry, there is not enough stock available for one of your products.');
            }

            await connection.query(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, unit_price_at_purchase)
                 VALUES (?, ?, ?, ?)`,
                [orderId, productId, quantity, product.price]
            );

            await connection.query(
                `UPDATE products
                 SET stock_quantity = stock_quantity - ?
                 WHERE product_id = ?`,
                [quantity, productId]
            );
        }

        await connection.commit();

        res.status(201).json({
            message: 'Your order has been placed successfully!',
            orderId
        });

    } catch (error) {
        await connection.rollback();

        res.status(400).json({
            error: error.message || 'Could not place your order.'
        });

    } finally {
        connection.release();
    }
});

function requireAdmin(req, res, next) {
    if (req.session && req.session.isAdmin) {
        return next();
    }

    res.redirect('/admin/login');
}

// Display login page
app.get('/admin/login', (req, res) => {
    if (req.session.isAdmin) {
        return res.redirect('/admin/dashboard');
    }

    res.sendFile(path.join(__dirname, 'views', 'admin-login.html'));
});

// Process login
app.post('/admin/login', async (req, res) => {
    const { username, password } = req.body;

    if (
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        !process.env.ADMIN_USERNAME ||
        !process.env.ADMIN_PASSWORD_HASH
    ) {
        return res.status(400).send('Invalid login details.');
    }

    try {
        const passwordMatches = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );

        if (
            username !== process.env.ADMIN_USERNAME ||
            !passwordMatches
        ) {
            return res.status(401).send('Incorrect username or password.');
        }

        req.session.regenerate((error) => {
            if (error) {
                return res.status(500).send('Could not start your session.');
            }

            req.session.isAdmin = true;

            req.session.save((saveError) => {
                if (saveError) {
                    return res.status(500).send('Could not save your session.');
                }

                res.redirect('/admin/dashboard');
            });
        });

    } catch (error) {
        console.error('Admin login error:', error);
        res.status(500).send('Login failed. Please try again.');
    }
});

// Protected admin dashboard
app.get('/admin/dashboard', requireAdmin, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'admin-dashboard.html'));
});

// Admin logout
app.post('/admin/logout', requireAdmin, (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send('Could not log out.');
        }

        res.clearCookie('connect.sid');
        res.redirect('/admin/login');
    });
});

app.listen(PORT, () => {
    console.log(`Mzansi Fresh is running at http://localhost:${PORT}`);
});