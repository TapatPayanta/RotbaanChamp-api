require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const sanitize = require("mongo-sanitize");
const connectDB = require("./config/db");

const app = express();                 // <-- create app FIRST

// security middlewares
app.disable("x-powered-by");
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

// sanitize inputs (works with Express 5)
app.use((req, _res, next) => {
    if (req.body) req.body = sanitize(req.body);
    if (req.query) req.query = sanitize(req.query);
    if (req.params) req.params = sanitize(req.params);
    next();
});

// CORS
const allowed = new Set([
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:5173",
    process.env.FRONTEND_ORIGIN,
    process.env.FRONTEND_ORIGIN_ALT,
].filter(Boolean));

app.use(cors({
    origin: (origin, cb) => (!origin || allowed.has(origin)) ? cb(null, true) : cb(new Error("Not allowed by CORS")),
}));

app.use(express.json());

// routes
app.use("/cars", require("./routes/cars"));

app.get("/health", (_req, res) => {
    const dbUp = require("mongoose").connection.readyState === 1;
    res.json({ ok: true, db: dbUp ? "up" : "down" });
});

const PORT = process.env.PORT || 3000;
(async () => {
    await connectDB();
    app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
})();
