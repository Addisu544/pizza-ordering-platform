const db = require('../config/db');

const addPizza = async (payload, file) => {
    const { name, description, toppings, price } = payload;
    const pizzaImg = file ? file.path : null;
    const toppingsString = Array.isArray(toppings) ? toppings.join(', ') : toppings;

    console.log('Inserting pizza:', { name, description, toppings: toppingsString, price, pizzaImg });

    const query = `
            INSERT INTO pizzas (name, description, toppings, price, pizza_img)
            VALUES (?, ?, ?, ?, ?)`;

    const result = await db.query(query, [name, description, toppingsString, price, pizzaImg]);
    return { id: result[0].insertId, name, description, toppings: toppingsString, price, pizza_img: pizzaImg };
};

const getPizzas = async () => {
    const [result] = await db.query('SELECT * FROM pizzas');
    return result;
};

module.exports = {
    addPizza,
    getPizzas,
};
