import { RentalService } from "../services/rentalService";

export class RentalController{
    constructor(private readonly rentalService: RentalService) {}
    
    async listAvailableVehicles() {
        try {
            const vechiles = await this.rentalService.getAvailableVehicles()
            console.log('Available vehicles :', vechiles);
            return vechiles;
        } catch (err) {
            console.error(err)
        }
    }
}