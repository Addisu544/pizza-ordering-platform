const express = require('express');
const staffController = require('../controllers/staff.controller');

const router = express.Router();

router.get('/staffs', staffController.getStaffs);
router.get('/admin/role-counts', staffController.getRoleCounts);

module.exports = router;
