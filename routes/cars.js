const express = require("express");
const Car = require("../models/car");
const router = express.Router();
const cars = require("../controllers/cars")

// GET /cars  (basic list; later we’ll add filters/pagination)
router.get("/", async (req, res) => {
    try {
        const cars = await Car.find().sort({ createdAt: -1 }).limit(50);
        res.json(cars);
    } catch (e) {
        res.status(500).json({ error: "Failed to fetch cars" });
    }
});

// GET /cars/:id  (detail)
router.get("/:id", async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return res.status(404).json({ error: "Not found" });
        res.json(car);
    } catch (e) {
        res.status(400).json({ error: "Invalid id" });
    }
});

router.get("/", cars.listCars);

module.exports = router;
