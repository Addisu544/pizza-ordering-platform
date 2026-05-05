const express = require('express');
const orderController = require('../controllers/order.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/orders', orderController.createOrder);
router.get('/orders', orderController.getOrders);
router.get('/deliveries', orderController.getDeliveries);
router.put('/orders/:orderId/status', orderController.updateOrderStatus);
router.get('/orderhistory', authenticateToken, orderController.getOrderHistory);
router.get('/admin/order-status-counts', orderController.getOrderStatusCounts);

module.exports = router;
