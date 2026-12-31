const db = require('../config/db');

async function seedPerformanceOrders() {
    const connection = await db.getConnection();

    try {
        console.log('Starting performance data generation...');

        const [customers] = await connection.query(
            'SELECT customer_id FROM customers'
        );

        if (customers.length === 0) {
            throw new Error('No customers found.');
        }

        const orders = [];

        const slots = [
            '08:00-10:00',
            '10:00-12:00',
            '12:00-14:00',
            '14:00-16:00',
            '16:00-18:00'
        ];

        for (let i = 0; i < 5000; i++) {
            const customer = customers[
                Math.floor(Math.random() * customers.length)
            ];

            const daysAgo = Math.floor(Math.random() * 365);

            const orderDate = new Date();
            orderDate.setDate(orderDate.getDate() - daysAgo);

            const deliveryDate = new Date(orderDate);
            deliveryDate.setDate(deliveryDate.getDate() + 2);

            orders.push([
                customer.customer_id,
                orderDate,
                deliveryDate.toISOString().slice(0, 10),
                slots[Math.floor(Math.random() * slots.length)],
                'Pending'
            ]);
        }

        await connection.beginTransaction();

        await connection.query(
            `INSERT INTO orders
            (customer_id, order_date, delivery_date, delivery_slot, order_status)
            VALUES ?`,
            [orders]
        );

        await connection.commit();

        console.log('Successfully inserted 5,000 test orders.');

    } catch (error) {
        await connection.rollback();
        console.error('Seeding failed:', error);

    } finally {
        connection.release();
        await db.end();
    }
}

seedPerformanceOrders();