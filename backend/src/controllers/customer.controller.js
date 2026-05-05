const customerService = require('../services/customer.service');

const getCustomers = async (req, res) => {
    try {
        const result = await customerService.getCustomers();
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error fetching customers' });
    }
};

const getSubcityCounts = async (req, res) => {
    try {
        const subcityCounts = await customerService.getSubcityCounts();
        res.json(subcityCounts);
    } catch (err) {
        console.error('Error fetching subcity counts:', err);
        res.status(500).json({ error: 'Error fetching subcity counts' });
    }
};

module.exports = {
    getCustomers,
    getSubcityCounts,
};
