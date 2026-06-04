import express from 'express';
import { InMemoryVehicleRepository } from './repositories/VehicleRepository';
import { RentalService } from './services/rentalService'
import { RentalController } from './controllers/rentalController';

const app = express();
app.use(express.json());


const vehicleRepository = new InMemoryVehicleRepository()
const rentalService = new RentalService(vehicleRepository)
const rentalController = new RentalController(rentalService)

async function seedData() {
    await vehicleRepository.create({ brand: 'Toyota', model: 'Camry', dailyRate: 45 });
    await vehicleRepository.create({ brand: 'Honda', model: 'Civic', dailyRate: 40 });
    console.log('Dummy data seeded.');
}
seedData();


app.get('/api/vehicles', async (req, res) => {
    try {
        const vehicles = await rentalController.listAvailableVehicles();
        res.status(200).json(vehicles);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch vehicles" });
    }
});

app.post('/api/vehicles/:id/rent', async (req, res) => {
    try {
        const vehicleId = String(req.params.id);
        const userId = req.body.userId; 
        
        await rentalService.rentVehicle(vehicleId, userId);
        res.status(200).json({ message: "Vehicle rented successfully!" });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

app.listen(3000,() => {
    console.log('App is running on port: 3000');
})