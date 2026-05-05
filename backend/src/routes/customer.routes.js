const express = require('express');
const customerController = require('../controllers/customer.controller');

const router = express.Router();

router.get('/customers', customerController.getCustomers);
router.get('/customers/subcity-counts', customerController.getSubcityCounts);

module.exports = router;
