const { CreateCityDto, UpdateCityDto } = require('../dto/city.dto');

class CityService {
    constructor() {
        this.cities = [];
        this.nextId = 1;
    }

    findAll() {
        return this.cities;
    }

    findOne(id) {
        const city = this.cities.find(city => city.id === id);
        if (!city) throw new Error('City not found');
        return city;
    }

    create(createCityDto) {
        const dto = new CreateCityDto(createCityDto);
        dto.validate();

        const city = {
            id: this.nextId++,
            ...dto
        };

        this.cities.push(city);
        return city;
    }

    update(id, updateCityDto) {
        const index = this.cities.findIndex(city => city.id === id);
        if (index === -1) throw new Error('City not found');

        const dto = new UpdateCityDto(updateCityDto);
        this.cities[index] = {
            ...this.cities[index],
            ...(dto.name && { name: dto.name }),
            ...(dto.country && { country: dto.country }),
            ...(dto.population !== undefined && { population: dto.population })
        };

        return this.cities[index];
    }

    remove(id) {
        const index = this.cities.findIndex(city => city.id === id);
        if (index === -1) throw new Error('City not found');

        return this.cities.splice(index, 1)[0];
    }
}

module.exports = new CityService();
