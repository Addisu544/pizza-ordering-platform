const pizzaService = require('../services/pizza.service');

const addPizza = async (req, res) => {
    const { name, description, toppings, price } = req.body;

    try {
        const pizza = await pizzaService.addPizza({ name, description, toppings, price }, req.file);
        res.status(201).json(pizza);
    } catch (err) {
        console.error('Error adding pizza:', err);
        res.status(500).json({ error: 'Error adding pizza' });
    }
};

const getPizzas = async (req, res) => {
    try {
        const result = await pizzaService.getPizzas();
        res.json(result);
    } catch (err) {
        console.error('Error fetching pizzas:', err);
        res.status(500).json({ error: 'Error fetching pizzas' });
    }
};

module.exports = {
    addPizza,
    getPizzas,
};
