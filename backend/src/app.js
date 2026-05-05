const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const customerRoutes = require('./routes/customer.routes');
const staffRoutes = require('./routes/staff.routes');
const pizzaRoutes = require('./routes/pizza.routes');
const orderRoutes = require('./routes/order.routes');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads'));

app.use('/api', authRoutes);
app.use('/api', customerRoutes);
app.use('/api', staffRoutes);
app.use('/api', pizzaRoutes);
app.use('/api', orderRoutes);

module.exports = app;
