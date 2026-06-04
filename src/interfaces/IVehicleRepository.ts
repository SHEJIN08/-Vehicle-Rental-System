import { IVehicle, CreateVehicleRequest, UpdateVehicleRequest } from './types'

export interface IVehicleRepository {
    findById(id: string): Promise<IVehicle | null>;
    findAllAvailable(): Promise<IVehicle[]>;
    create(data: CreateVehicleRequest): Promise<IVehicle>;
    update(id: string, data: UpdateVehicleRequest): Promise<IVehicle | null>;
}