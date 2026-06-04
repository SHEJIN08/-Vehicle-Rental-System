import { IVehicleRepository } from "../interfaces/IVehicleRepository";
import { VehicleResponse } from "../interfaces/types";

export class RentalService{
    constructor(private readonly vehicleRepository: IVehicleRepository) {}

    async getAvailableVehicles(): Promise<VehicleResponse[]> {
        return await this.vehicleRepository.findAllAvailable();
    }

    async rentVehicle(vehicleId: string, userId: string) : Promise<boolean>{
        const vechile = await this.vehicleRepository.findById(vehicleId);

        if(!vechile || !vechile.isAvailable){
            throw new Error('Vehicle is not available')
        }

        await this.vehicleRepository.update(vehicleId, { isAvailable: false});
        return true;
    }
}