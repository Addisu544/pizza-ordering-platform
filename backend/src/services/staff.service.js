const db = require('../config/db');

const getStaffs = async () => {
    const [result] = await db.query('SELECT id, first_name, last_name, phone, email, role FROM staffs');
    return result;
};

const getRoleCounts = async () => {
    const [result] = await db.query(`
            SELECT 
                (SELECT COUNT(*) FROM customers) AS total_customers,
                (SELECT COUNT(*) FROM staffs WHERE role = 'Administrator') AS total_admins,
                (SELECT COUNT(*) FROM staffs WHERE role IN ('Chef', 'Super Chef')) AS total_chefs,
                (SELECT COUNT(*) FROM staffs WHERE role = 'Food Delivery') AS total_deliveries
        `);

    return {
        totalCustomers: result[0].total_customers,
        totalAdmins: result[0].total_admins,
        totalChefs: result[0].total_chefs,
        totalDeliveries: result[0].total_deliveries,
    };
};

module.exports = {
    getStaffs,
    getRoleCounts,
};
