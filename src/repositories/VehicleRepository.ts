import { IVehicleRepository } from '../interfaces/IVehicleRepository';
import { IVehicle, CreateVehicleRequest, UpdateVehicleRequest } from '../interfaces/types';

export class InMemoryVehicleRepository implements IVehicleRepository {
    private vehicles: IVehicle[] = [];

    async findById(id: string): Promise<IVehicle | null> {
        return this.vehicles.find(v => v.id === id) || null;
    }

    async findAllAvailable(): Promise<IVehicle[]> {
        return this.vehicles.filter(v => v.isAvailable);
    }

    async create(data: CreateVehicleRequest): Promise<IVehicle> {
        const newVehicle: IVehicle = { ...data, id: Date.now().toString(), isAvailable: true };
        this.vehicles.push(newVehicle);
        return newVehicle;
    }

    async update(id: string, data: UpdateVehicleRequest): Promise<IVehicle | null> {
        const index = this.vehicles.findIndex(v => v.id === id);
        if (index === -1) return null;
        this.vehicles[index] = { ...this.vehicles[index], ...data } as IVehicle;
        return this.vehicles[index];
    }
}