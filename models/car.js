const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
    {
        make: { type: String, required: true, trim: true },
        model: { type: String, required: true, trim: true },
        year: { type: Number, required: true, min: 1980, max: 2100 },
        price: { type: Number, required: true, min: 0 },
        mileage: { type: Number, min: 0, default: null },
        transmission: {
            type: String,
            required: true,
            enum: ["เกียร์ออโต้", "เกียร์ธรรมดา", "-"],
            default: "-",
        },
        images: { type: [String], default: [] },
        description: { type: String, trim: true, default: "" },
    },
    { timestamps: true }
);

// helpful indexes
carSchema.index({ make: 1, model: 1 });
carSchema.index({ price: 1 });
carSchema.index({ year: -1 });
// optional: text search
// carSchema.index({ make: "text", model: "text", description: "text" });

module.exports = mongoose.model("Car", carSchema);  // <-- capitalized