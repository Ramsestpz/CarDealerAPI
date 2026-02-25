import { Injectable, NotFoundException } from '@nestjs/common';

import { Car } from '../core/models/car.entity';

@Injectable()
export class CarsService {
    private cars: Car[] = [
        {
            id: '1',
            brand: 'Toyota',
            model: 'Corolla',
        },
        {
            id: '2',
            brand: 'Honda',
            model: 'Civic',
        },
        {
            id: '3',
            brand: 'Jeep',
            model: 'Cherokee',
        },
    ];

    findAll() {
        return this.cars;
    }

    findOneById(id: string) {
        const car = this.cars.find((car) => car.id === id);
        if (!car) throw new NotFoundException(`Car with id '${id}' not found`);

        return car;
    }

    create(createCarDto: { brand: string; model: string }) {
        const car: Car = {
            id: (this.cars.length + 1).toString(),
            ...createCarDto,
        };

        this.cars.push(car);

        return car;
    }

    update(id: string, updateCarDto: { brand?: string; model?: string }) {
        let carDB = this.findOneById(id);

        this.cars = this.cars.map((car) => {
            if (car.id === id) {
                carDB = { ...carDB, ...updateCarDto, id };
                return carDB;
            }

            return car;
        });

        return carDB;
    }

    delete(id: string) {
        this.findOneById(id);
        this.cars = this.cars.filter((car) => car.id !== id);
    }
}
