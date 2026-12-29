async function loadAdminOrders() {
    const tableBody = document.getElementById('orders-table-body');

    try {
        const response = await fetch('/api/admin/orders');

        if (!response.ok) {
            throw new Error('Could not load orders.');
        }

        const orders = await response.json();

        tableBody.innerHTML = '';

        if (orders.length === 0) {
            tableBody.innerHTML =
                '<tr><td colspan="7">No orders found.</td></tr>';
            return;
        }

        orders.forEach(order => {
            const row = document.createElement('tr');

            const values = [
                `#${order.order_id}`,
                `${order.first_name} ${order.last_name}`,
                order.phone,
                order.delivery_address,
                order.delivery_date
                    ? String(order.delivery_date).slice(0, 10)
                    : 'Not specified',
                order.delivery_slot || 'Not specified',
                order.order_status
            ];

            values.forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        tableBody.innerHTML =
            '<tr><td colspan="7">Could not load orders.</td></tr>';

        console.error(error);
    }
}

loadAdminOrders();
