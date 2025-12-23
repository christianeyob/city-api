const cityService = require('../services/city.service');

const getCities = (req, res) => {
    try {
        const cities = cityService.findAll();
        res.status(200).json({ cities });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getCity = (req, res) => {
    try {
        const city = cityService.findOne(parseInt(req.params.id));
        res.status(200).json({ city });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

const createCity = (req, res) => {
    try {
        const city = cityService.create(req.body);
        res.status(201).json({ city });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const updateCity = (req, res) => {
    try {
        const city = cityService.update(parseInt(req.params.id), req.body);
        res.status(200).json({ city });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

const deleteCity = (req, res) => {
    try {
        cityService.remove(parseInt(req.params.id));
        res.status(200).json({ message: 'City deleted successfully' });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

module.exports = {
    getCities,
    getCity,
    createCity,
    updateCity,
    deleteCity
};
