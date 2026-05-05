const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();

router.post('/register', authController.registerCustomer);
router.post('/register-staff', authController.registerStaff);
router.post('/login', authController.login);

module.exports = router;
