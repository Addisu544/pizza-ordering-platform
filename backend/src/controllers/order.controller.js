const orderService = require('../services/order.service');

const createOrder = async (req, res) => {
    console.log('Received order:', req.body);
    const { email, pizzaName, toppings, number_of_items } = req.body;

    if (!email || !pizzaName || !toppings) {
        return res.status(400).json({ error: 'Email, pizza name, and toppings are required' });
    }

    try {
        const order = await orderService.createOrder({ email, pizzaName, toppings, number_of_items });
        if (order?.invalid) {
            return res.status(400).json({ error: 'Invalid email or pizza name' });
        }
        res.status(201).json(order);
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Failed to create order' });
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await orderService.getOrders();
        res.json(orders);
    } catch (err) {
        console.error('Error fetching orders:', err);
        res.status(500).json({ error: 'Error fetching orders' });
    }
};

const getDeliveries = async (req, res) => {
    try {
        const deliveries = await orderService.getDeliveries();
        res.json(deliveries);
    } catch (err) {
        console.error('Error fetching deliveries:', err);
        res.status(500).json({ error: 'Error fetching deliveries' });
    }
};

const updateOrderStatus = async (req, res) => {
    const { orderId } = req.params;
    const { status } = req.body;

    try {
        if (!status || !orderId) {
            return res.status(400).json({ error: 'Missing status or order ID' });
        }

        await orderService.updateOrderStatus(orderId, status);
        res.status(200).json({ message: 'Order status updated successfully' });
    } catch (err) {
        console.error('Error updating order status:', err);
        res.status(500).json({ error: 'Error updating order status' });
    }
};

const getOrderHistory = async (req, res) => {
    const userId = req.user.id;
    console.log('Fetching order history for user ID:', userId);

    try {
        const history = await orderService.getOrderHistory(userId);
        console.log('Order history fetched:', history);
        res.json(history);
    } catch (err) {
        console.error('Error fetching user order history:', err);
        res.status(500).json({ error: 'Error fetching user order history' });
    }
};

const getOrderStatusCounts = async (req, res) => {
    try {
        const statusCounts = await orderService.getOrderStatusCounts();
        res.json(statusCounts);
    } catch (err) {
        console.error('Error fetching order status counts:', err);
        res.status(500).json({ error: 'Error fetching order status counts' });
    }
};

module.exports = {
    createOrder,
    getOrders,
    getDeliveries,
    updateOrderStatus,
    getOrderHistory,
    getOrderStatusCounts,
};
