const staffService = require('../services/staff.service');

const getStaffs = async (req, res) => {
    try {
        const result = await staffService.getStaffs();
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error fetching staffs' });
    }
};

const getRoleCounts = async (req, res) => {
    try {
        const roleCounts = await staffService.getRoleCounts();
        res.json(roleCounts);
    } catch (err) {
        console.error('Error fetching role counts:', err);
        res.status(500).json({ error: 'Error fetching role counts' });
    }
};

module.exports = {
    getStaffs,
    getRoleCounts,
};
