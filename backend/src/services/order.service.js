const db = require('../config/db');

const createOrder = async (payload) => {
    const { email, pizzaName, toppings, number_of_items } = payload;
    const status = 'queued';

    const [customerResult] = await db.query(
        'SELECT id FROM customers WHERE email = ?',
        [email]
    );
    const customerId = customerResult[0]?.id;

    const [pizzaResult] = await db.query(
        'SELECT id FROM pizzas WHERE name = ?',
        [pizzaName]
    );
    const pizzaId = pizzaResult[0]?.id;

    if (!customerId || !pizzaId) {
        return { invalid: true };
    }

    const toppingsString = Array.isArray(toppings) ? toppings.join(', ') : toppings;

    const [result] = await db.query(
        'INSERT INTO orders (email, pizza_name, toppings, status, customer_id, pizza_id, number_of_items ) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [email, pizzaName, toppingsString, status, customerId, pizzaId, number_of_items]
    );

    return { id: result.insertId, email, pizzaName, toppings: toppingsString, status };
};

const getOrders = async () => {
    const [result] = await db.query(`
            SELECT 
                o.id AS order_id,
                o.pizza_name,
                o.toppings,
                c.phobia,
                o.status,
                c.first_name AS fname,
                c.last_name AS lname,
                c.phone_number 
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
        `);

    return result.map((order) => ({
        ...order,
        toppings: order.toppings ? order.toppings.split(',').map((topping) => topping.trim()) : [],
    }));
};

const getDeliveries = async () => {
    const [result] = await db.query(`
            SELECT 
                o.id AS order_id,
                p.name AS pizza_name,
                p.price,
                c.country,
                c.subcity,
                c.kebele,
                c.first_name AS fname,
                c.last_name AS lname,
                c.phone_number,
                o.status
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
            JOIN pizzas p ON o.pizza_id = p.id  -- Assuming pizza_id exists in orders
        `);
    return result;
};

const updateOrderStatus = async (orderId, status) => {
    await db.query(`
            UPDATE orders
            SET status = ?
            WHERE id = ?
        `, [status, orderId]);
};

const getOrderHistory = async (userId) => {
    const [result] = await db.query(`
            SELECT 
                p.name AS pizza_name,
                p.price,
                o.created_at AS order_date,  -- Use created_at for order date
                o.status AS order_status      -- Add the status column
            FROM orders o
            JOIN pizzas p ON o.pizza_id = p.id
            WHERE o.customer_id = ?
        `, [userId]);
    return result;
};

const getOrderStatusCounts = async () => {
    const [result] = await db.query(`
            SELECT 
                status, 
                COUNT(*) AS count 
            FROM orders 
            GROUP BY status
        `);

    const statusCounts = {
        queued: 0,
        preparing: 0,
        on_route: 0,
        delivered: 0,
    };

    result.forEach((row) => {
        statusCounts[row.status] = parseInt(row.count, 10);
    });

    return statusCounts;
};

module.exports = {
    createOrder,
    getOrders,
    getDeliveries,
    updateOrderStatus,
    getOrderHistory,
    getOrderStatusCounts,
};
