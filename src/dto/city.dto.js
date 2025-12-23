// CreateCityDto
class CreateCityDto {
    constructor(data) {
        this.name = data.name;
        this.country = data.country;
        this.population = data.population || 0;
    }

    validate() {
        if (!this.name || !this.country) {
            throw new Error('Name and country are required');
        }
    }
}

// UpdateCityDto
class UpdateCityDto {
    constructor(data) {
        this.name = data.name;
        this.country = data.country;
        this.population = data.population;
    }
}

module.exports = { CreateCityDto, UpdateCityDto };
