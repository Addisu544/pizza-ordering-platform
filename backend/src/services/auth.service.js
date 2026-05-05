const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const registerCustomer = async (payload) => {
    const { first_name, last_name, phone_number, address, email, country, subcity, kebele, phobia, password } = payload;
    const role = 'customer';
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
            INSERT INTO customers (first_name, last_name, phone_number, address, email, country, subcity, kebele, role, phobia, password)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const result = await db.query(query, [first_name, last_name, phone_number, address, email, country, subcity, kebele, role, phobia, hashedPassword]);
    return { id: result[0].insertId, first_name, last_name, email };
};

const registerStaff = async (payload) => {
    const { first_name, last_name, phone, email, password, role } = payload;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
            INSERT INTO staffs (first_name, last_name, phone, email, password, role)
            VALUES (?, ?, ?, ?, ?, ?)`;

    const result = await db.query(query, [first_name, last_name, phone, email, hashedPassword, role]);
    return { id: result[0].insertId, first_name, last_name, email, role };
};

const login = async (payload) => {
    const { email, password } = payload;
    let [staffs] = await db.query('SELECT * FROM staffs WHERE email = ?', [email]);
    let user;

    if (staffs.length === 0) {
        let [customers] = await db.query('SELECT * FROM customers WHERE email = ?', [email]);
        if (customers.length === 0) {
            return null;
        }
        user = customers[0];
    } else {
        user = staffs[0];
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return null;
    }

    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'secret_key'
    );

    return {
        token,
        role: user.role,
        firstName: user.first_name || user.firstName,
        lastName: user.last_name || user.lastName,
    };
};

module.exports = {
    registerCustomer,
    registerStaff,
    login,
};
