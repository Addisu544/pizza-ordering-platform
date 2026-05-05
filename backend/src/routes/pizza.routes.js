const express = require('express');
const pizzaController = require('../controllers/pizza.controller');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.post('/pizzas', upload.single('pizza_img'), pizzaController.addPizza);
router.get('/pizzas', pizzaController.getPizzas);

module.exports = router;
