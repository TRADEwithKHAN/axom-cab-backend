const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Dummy database for active drivers in Assam
let drivers = [
    { id: 1, name: "Jiten Boro", location: "Guwahati", status: "Available" },
    { id: 2, name: "Rahul Kalita", location: "Jorhat", status: "Available" },
    { id: 3, name: "Pranjal Saikia", location: "Dibrugarh", status: "Busy" }
];

// Test Route
app.get('/', (req, res) => {
    res.send("🚕 AxomCab Backend is Running Live on Android!");
});

// API to get all available drivers
app.get('/api/drivers', (req, res) => {
    res.json(drivers);
});

// API to request a ride
app.post('/api/book', (req, res) => {
    const { pickup, drop } = req.body;
    if (!pickup || !drop) {
        return res.status(400).json({ error: "Pickup and Drop locations are required!" });
    }
    
    // Simple logic to match a driver
    const availableDriver = drivers.find(d => d.status === "Available");
    
    if (availableDriver) {
        availableDriver.status = "Busy"; // Driver accept ho gaya
        res.json({
            success: true,
            message: "Ride booked successfully!",
            driver: availableDriver.name,
            pickup: pickup,
            drop: drop
        });
    } else {
        res.status(404).json({ success: false, message: "No drivers available right now." });
    }
});

app.listen(PORT, () => {
    console.log(`Server is speeding on http://localhost:${PORT}`);
});
0

