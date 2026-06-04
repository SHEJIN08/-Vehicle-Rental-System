export interface IVehicle {
    id: string;
    brand: string;
    model: string;
    dailyRate: number;
    isAvailable: boolean;
}


export type VehicleResponse = Readonly<IVehicle>;

export type CreateVehicleRequest = Pick<IVehicle, 'brand' | 'model' | 'dailyRate'>;

export type UpdateVehicleRequest = Partial<Omit<IVehicle, 'id'>>;   