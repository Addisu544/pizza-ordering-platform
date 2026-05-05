const db = require('../config/db');

const getCustomers = async () => {
    const [result] = await db.query('SELECT id, first_name, last_name, phone_number, email, country, subcity, kebele FROM customers');
    return result;
};

const getSubcityCounts = async () => {
    const [result] = await db.query(`
            SELECT 
                subcity,
                COUNT(*) AS count 
            FROM customers 
            GROUP BY subcity
        `);

    return result.map((row) => ({
        label: row.subcity,
        value: row.count,
    }));
};

module.exports = {
    getCustomers,
    getSubcityCounts,
};
