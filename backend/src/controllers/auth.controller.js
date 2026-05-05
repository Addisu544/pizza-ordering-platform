const authService = require('../services/auth.service');

const registerCustomer = async (req, res) => {
    const { first_name, last_name, phone_number, address, email, country, subcity, kebele, phobia, password } = req.body;

    try {
        const customer = await authService.registerCustomer({
            first_name,
            last_name,
            phone_number,
            address,
            email,
            country,
            subcity,
            kebele,
            phobia,
            password,
        });
        res.status(201).json(customer);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error registering customer' });
    }
};

const registerStaff = async (req, res) => {
    const { first_name, last_name, phone, email, password, role } = req.body;

    try {
        const staff = await authService.registerStaff({ first_name, last_name, phone, email, password, role });
        res.status(201).json(staff);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error registering staff' });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const response = await authService.login({ email, password });
        if (!response) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        res.json(response);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error logging in' });
    }
};

module.exports = {
    registerCustomer,
    registerStaff,
    login,
};
