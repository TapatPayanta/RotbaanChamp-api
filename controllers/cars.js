// list cars with search + filters
exports.listCars = async (req, res) => {
    const { search, make, model, trans, year, priceMin, priceMax } = req.query;

    const filter = {};

    // search bar: search the "name" of the car
    // if you don't have a "name" field, use make+model (most common)
    if (search) {
        const rx = new RegExp(search.trim(), "i");
        filter.$or = [{ make: rx }, { model: rx }]; // acts like a "name" search
    }

    if (make && make !== "all") filter.make = make;
    if (model && model !== "all") filter.model = model;
    if (trans && trans !== "all") filter.transmission = trans;
    if (year && year !== "all") filter.year = Number(year);

    // price
    if (priceMin || priceMax) {
        filter.price = {};
        if (priceMin) filter.price.$gte = Number(priceMin);
        if (priceMax) filter.price.$lte = Number(priceMax);
    }

    const cars = await Car.find(filter).sort({ createdAt: -1 });
    res.json(cars);
};
