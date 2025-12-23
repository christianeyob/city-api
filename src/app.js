const express = require('express');
const cityController = require('./controllers/city.controller');

const app = express();

app.use(express.json());

// City routes
app.get('/cities', cityController.getCities);
app.get('/cities/:id', cityController.getCity);
app.post('/cities', cityController.createCity);
app.put('/cities/:id', cityController.updateCity);
app.delete('/cities/:id', cityController.deleteCity);

module.exports = app;
