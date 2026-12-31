let currentPage = 1;

async function loadAdminOrders(page = 1) {
    const tableBody = document.getElementById('orders-table-body');

    try {
        const response = await fetch(`/api/admin/orders?page=${page}`);

        if (!response.ok) {
            throw new Error('Could not load orders.');
        }

        const data = await response.json();
        const orders = data.orders;

        currentPage = data.page;

        tableBody.innerHTML = '';

        if (orders.length === 0) {
            tableBody.innerHTML =
                '<tr><td colspan="7">No orders found.</td></tr>';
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

        document.getElementById('pagination-info').textContent =
            `Page ${data.page} of ${data.totalPages}`;

        document.getElementById('previous-page').disabled =
            data.page <= 1;

        document.getElementById('next-page').disabled =
            data.page >= data.totalPages;

    } catch (error) {
        tableBody.innerHTML =
            '<tr><td colspan="7">Could not load orders.</td></tr>';

        console.error(error);
    }
}

document.getElementById('previous-page').addEventListener('click', () => {
    loadAdminOrders(currentPage - 1);
});

document.getElementById('next-page').addEventListener('click', () => {
    loadAdminOrders(currentPage + 1);
});

loadAdminOrders();