// api/seed.js
require("dotenv").config();   // <-- load .env first
const mongoose = require("mongoose");
const Car = require("./models/car");

const sampleCars = [
    {
        make: "Toyota",
        model: "Vios",
        year: 2013,
        price: 150000,
        mileage: 134965,
        transmission: "เกียร์ออโต้",
        images: [
            "/assets/cars/Vios/vios_1.jpg",
            "/assets/cars/Vios/vios_2.jpg",
            "/assets/cars/Vios/vios_3.jpg",
            "/assets/cars/Vios/vios_4.jpg",
            "/assets/cars/Vios/vios_5.jpg",
            "/assets/cars/Vios/vios_6.jpg",
        ],
        description: `
- เก๋งสองตอน
- สีแดง
- เชื้อเพลิงเบนซิน
- 4 สูบ 1497 ซีซี 109 แรงม้า
- นํ้าหนักรถ 1050 กก.
    `.trim(),
    },
    {
        make: "Isuzu",
        model: "D-Max",
        year: 2008,
        price: 100000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Dmax08/D_1.jpg",
            "/assets/cars/Dmax08/D_2.jpg",
            "/assets/cars/Dmax08/D_3.jpg",
            "/assets/cars/Dmax08/D_4.jpg",
            "/assets/cars/Dmax08/D_5.jpg",
            "/assets/cars/Dmax08/D_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีนํ้าตาล
- เชื้อเพลิงดีเซล
- 4 สูบ 2499 ซีซี 116 แรงม้า
- นํ้าหนักรถ 1500 กก.
- นํ้าหนักรวม 2650 กก.
    `.trim(),
    },
    {
        make: "Mitsubishi",
        model: "Triton",
        year: 2015,
        price: 150000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Trition15/T_1.jpg",
            "/assets/cars/Trition15/T_2.jpg",
            "/assets/cars/Trition15/T_3.jpg",
            "/assets/cars/Trition15/T_4.jpg",
            "/assets/cars/Trition15/T_5.jpg",
            "/assets/cars/Trition15/T_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีขาว
- เชื้อเพลิงดีเซล
- 4 สูบ 2477 ซีซี 128 แรงม้า
- นํ้าหนักรถ 1500 กก.
- นํ้าหนักรวม 2580 กก.
    `.trim(),
    },
    {
        make: "Isuzu",
        model: "Dragon Eyes",
        year: 2001,
        price: 110000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Rodeo/R_1.jpg",
            "/assets/cars/Rodeo/R_2.jpg",
            "/assets/cars/Rodeo/R_3.jpg",
            "/assets/cars/Rodeo/R_4.jpg",
            "/assets/cars/Rodeo/R_5.jpg",
            "/assets/cars/Rodeo/R_6.jpg",
        ],
        description: `
- สอนตอนท้ายบรรทุก
- สีนํ้าตาล
- เชื้อเพลิงดีเซล
- 4 สูบ 2999 ซีซี 146 แรงม้า
- นํ้าหนักรถ 1700 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Vigo Champ",
        year: 2012,
        price: 165000,
        mileage: 242263,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Hilux012/H_1.jpg",
            "/assets/cars/Hilux012/H_2.jpg",
            "/assets/cars/Hilux012/H_3.jpg",
            "/assets/cars/Hilux012/H_4.jpg",
            "/assets/cars/Hilux012/H_5.jpg",
            "/assets/cars/Hilux012/H_6.jpg",
        ],
        description: `
- สอนตอนท้ายบรรทุกสีประตู
- สีเขียวดำ
- เชื้อเพลิงดีเซล
- 4 สูบ 2494 ซีซี 144 แรงม้า
- นํ้าหนักรถ 1700 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Ventury",
        year: 2005,
        price: 270000,
        mileage: null,
        transmission: "เกียร์ออโต้",
        images: [
            "/assets/cars/Hiace/H_1.jpg",
            "/assets/cars/Hiace/H_2.jpg",
            "/assets/cars/Hiace/H_3.jpg",
            "/assets/cars/Hiace/H_4.jpg",
            "/assets/cars/Hiace/H_5.jpg",
            "/assets/cars/Hiace/H_6.jpg",
        ],
        description: `
- รถตู้สี่ตอน
- สีขาว
- เชื้อเพลิงเบนซิน + แก๊ส
- 4 สูบ 2694 ซีซี 151 แรงม้า
- นํ้าหนักรถ 2050 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Fortuner",
        year: 2005,
        price: 280000,
        mileage: 231321,
        transmission: "เกียร์ออโต้",
        images: [
            "/assets/cars/Fortuner/F_1.jpg",
            "/assets/cars/Fortuner/F_2.jpg",
            "/assets/cars/Fortuner/F_3.jpg",
            "/assets/cars/Fortuner/F_4.jpg",
            "/assets/cars/Fortuner/F_5.jpg",
            "/assets/cars/Fortuner/F_6.jpg",
        ],
        description: `
- รถสามตอน
- สีดำ
- เชื้อเพลิงดีเซล
- 4 สูบ 2982 ซีซี 163 แรงม้า
- นํ้าหนักรถ 1900 กก.
    `.trim(),
    },
    {
        make: "Isuzu",
        model: "D-Max 1.9",
        year: 2018,
        price: 150000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/TruckD/T_1.jpg",
            "/assets/cars/TruckD/T_2.jpg",
            "/assets/cars/TruckD/T_3.jpg",
            "/assets/cars/TruckD/T_4.jpg",
            "/assets/cars/TruckD/T_5.jpg",
            "/assets/cars/TruckD/T_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีแดง ขาว นํ้าเงิน
- เชื้อเพลิงดีเซล
- 4 สูบ 1898 ซีซี 150 แรงม้า
- นํ้าหนักรถ 1750 กก.
- นํ้าหนักรวม 2700 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Commuter",
        year: 2005,
        price: 280000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Commuter/C_1.jpg",
            "/assets/cars/Commuter/C_2.jpg",
            "/assets/cars/Commuter/C_3.jpg",
            "/assets/cars/Commuter/C_4.jpg",
            "/assets/cars/Commuter/C_5.jpg",
            "/assets/cars/Commuter/C_6.jpg",
        ],
        description: `
- รถตู้โดยสาร
- สีเทา
- เชื้อเพลิงดีเซล
- 4 สูบ 109 แรงม้า
- นํ้าหนักรถ 2300 กก.
    `.trim(),
    },
    {
        make: "Isuzu",
        model: "D-Max",
        year: 2005,
        price: 135000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Dmax05/D_1.jpg",
            "/assets/cars/Dmax05/D_2.jpg",
            "/assets/cars/Dmax05/D_3.jpg",
            "/assets/cars/Dmax05/D_4.jpg",
            "/assets/cars/Dmax05/D_5.jpg",
            "/assets/cars/Dmax05/D_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีเทา
- เชื้อเพลิงดีเซล
- 4 สูบ 146 แรงม้า
- นํ้าหนักรถ 1550 กก.
- นํ้าหนักรวม 1650 กก.
    `.trim(),
    },
    {
        make: "Mitsubishi",
        model: "Triton",
        year: 2011,
        price: 100000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Triton11/T_1.jpg",
            "/assets/cars/Triton11/T_2.jpg",
            "/assets/cars/Triton11/T_3.jpg",
            "/assets/cars/Triton11/T_4.jpg",
            "/assets/cars/Triton11/T_5.jpg",
            "/assets/cars/Triton11/T_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีเทา
- เชื้อเพลิงเบนซิน + แก๊ส LPG
- 4 สูบ 2351 ซีซี 128 แรงม้า
- นํ้าหนักรถ 1550 กก.
- นํ้าหนักรวม 2580 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Prerunner",
        year: 2007,
        price: 170000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Hilux07/H_1.jpg",
            "/assets/cars/Hilux07/H_2.jpg",
            "/assets/cars/Hilux07/H_3.jpg",
            "/assets/cars/Hilux07/H_4.jpg",
            "/assets/cars/Hilux07/H_5.jpg",
            "/assets/cars/Hilux07/H_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีดำ
- เชื้อเพลิงดีเซล
- 4 สูบ 2982 ซีซี 163 แรงม้า
- นํ้าหนักรถ 1550 กก.
- นํ้าหนักรวม 2650 กก.
    `.trim(),
    },
    {
        make: "Nissan",
        model: "Navara",
        year: 2013,
        price: 140000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Navara/N_1.jpg",
            "/assets/cars/Navara/N_2.jpg",
            "/assets/cars/Navara/N_3.jpg",
            "/assets/cars/Navara/N_4.jpg",
            "/assets/cars/Navara/N_5.jpg",
            "/assets/cars/Navara/N_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีเทา
- เชื้อเพลิงดีเซล
- เปิดแคบได้
- 4 สูบ 2488 ซีซี 144 แรงม้า
- นํ้าหนักรถ 1550 กก.
- นํ้าหนักรวม 2570 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Commuter",
        year: 2010,
        price: 135000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Commuter2/C_1.jpg",
            "/assets/cars/Commuter2/C_2.jpg",
            "/assets/cars/Commuter2/C_3.jpg",
            "/assets/cars/Commuter2/C_4.jpg",
            "/assets/cars/Commuter2/C_5.jpg",
            "/assets/cars/Commuter2/C_6.jpg",
        ],
        description: `
- รถตู้โดยสาร
- สีขาว เขียว ฟ้า
- เชื้อเพลิง CNG สลับเบนซิน
- 4 สูบ 151 แรงม้า
- นํ้าหนักรถ 2440 กก.
- นํ้าหนักรวม 3300 กก.
    `.trim(),
    },
    {
        make: "Honda",
        model: "City",
        year: 2013,
        price: 100000,
        mileage: 113288,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/City/C_1.jpg",
            "/assets/cars/City/C_2.jpg",
            "/assets/cars/City/C_3.jpg",
            "/assets/cars/City/C_4.jpg",
            "/assets/cars/City/C_5.jpg",
            "/assets/cars/City/C_6.jpg",
        ],
        description: `
- เก๋งสองตอน
- สีขาว
- เชื้อเพลิงเบนซิน
- 4 สูบ 1497 ซีซี 120 แรงม้า
- นํ้าหนักรถ 1100 กก.
    `.trim(),
    },
    {
        make: "Nissan",
        model: "Almera",
        year: 2012,
        price: 130000,
        mileage: null,
        transmission: "เกียร์ออโต้",
        images: [
            "/assets/cars/Almera/A_1.jpg",
            "/assets/cars/Almera/A_2.jpg",
            "/assets/cars/Almera/A_3.jpg",
            "/assets/cars/Almera/A_4.jpg",
            "/assets/cars/Almera/A_5.jpg",
            "/assets/cars/Almera/A_6.jpg",
        ],
        description: `
- เก๋งสองตอน
- สีขาว
- เกียร์ออโต้ push start
- เชื้อเพลิงเบนซิน
- 4 สูบ 1198 ซีซี 79 แรงม้า
- นํ้าหนักรถ 1050 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Vigo Champ",
        year: 2012,
        price: 160000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Hilux12/H_1.jpg",
            "/assets/cars/Hilux12/H_2.jpg",
            "/assets/cars/Hilux12/H_3.jpg",
            "/assets/cars/Hilux12/H_4.jpg",
            "/assets/cars/Hilux12/H_5.jpg",
            "/assets/cars/Hilux12/H_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีเทา
- เชื้อเพลิงดีเซล
- 4 สูบ 2949 ซีซี 102 แรงม้า
- นํ้าหนักรถ 1750 กก.
- นํ้าหนักรวม 2650 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Vigo",
        year: 2009,
        price: 130000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Hilux09/H_1.jpg",
            "/assets/cars/Hilux09/H_2.jpg",
            "/assets/cars/Hilux09/H_3.jpg",
            "/assets/cars/Hilux09/H_4.jpg",
            "/assets/cars/Hilux09/H_5.jpg",
            "/assets/cars/Hilux09/H_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีเทา
- เชื้อเพลิงดีเซล
- 4 สูบ 2494 ซีซี 102 แรงม้า
- นํ้าหนักรถ 1500 กก.
- นํ้าหนักรวม 2650 กก.
    `.trim(),
    },
    {
        make: "Isuzu",
        model: "Cameo",
        year: 1997,
        price: 70000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Cameo/C_1.jpg",
            "/assets/cars/Cameo/C_2.jpg",
            "/assets/cars/Cameo/C_3.jpg",
            "/assets/cars/Cameo/C_4.jpg",
            "/assets/cars/Cameo/C_5.jpg",
            "/assets/cars/Cameo/C_6.jpg",
        ],
        description: `
- รถสองตอน
- สีเขียว
- เชื้อเพลิงดีเซล
- 4 สูบ 2499 ซีซี 90 แรงม้า
- นํ้าหนักรถ 1400 กก.
- นํ้าหนักรวม 2450 กก.
    `.trim(),
    },
    {
        make: "Isuzu",
        model: "D-Max",
        year: 2005,
        price: 90000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Dmax005/D_1.jpg",
            "/assets/cars/Dmax005/D_2.jpg",
            "/assets/cars/Dmax005/D_3.jpg",
            "/assets/cars/Dmax005/D_4.jpg",
            "/assets/cars/Dmax005/D_5.jpg",
            "/assets/cars/Dmax005/D_6.jpg",
        ],
        description: `
- กระบะบรรทุก
- สีเทา
- เชื้อเพลิงดีเซล
- 4 สูบ 2499 ซีซี
- นํ้าหนักรถ 1550 กก.
- นํ้าหนักรวม 2600 กก.
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Vios",
        year: 2010,
        price: 125000,
        mileage: null,
        transmission: "เกียร์ออโต้",
        images: [
            "/assets/cars/Noname/N_1.jpg",
            "/assets/cars/Noname/N_2.jpg",
            "/assets/cars/Noname/N_3.jpg",
            "/assets/cars/Noname/N_4.jpg",
            "/assets/cars/Noname/N_5.jpg",
            "/assets/cars/Noname/N_6.jpg",
        ],
        description: `
- 
- 
- 
- 
- 
- 
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Vigo",
        year: 2005,
        price: 90000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Hilux05/H_1.jpg",
            "/assets/cars/Hilux05/H_2.jpg",
            "/assets/cars/Hilux05/H_3.jpg",
            "/assets/cars/Hilux05/H_4.jpg",
            "/assets/cars/Hilux05/H_5.jpg",
            "/assets/cars/Hilux05/H_6.jpg",
        ],
        description: `
- 
- 
- 
- 
- 
- 
    `.trim(),
    },
    {
        make: "Toyota",
        model: "Vigo",
        year: 2013,
        price: 168000,
        mileage: null,
        transmission: "เกียร์ธรรมดา",
        images: [
            "/assets/cars/Hilux13/H_1.jpg",
            "/assets/cars/Hilux13/H_2.jpg",
            "/assets/cars/Hilux13/H_3.jpg",
            "/assets/cars/Hilux13/H_4.jpg",
            "/assets/cars/Hilux13/H_5.jpg",
            "/assets/cars/Hilux13/H_6.jpg",
        ],
        description: `
- 
- 
- 
- 
- 
- 
    `.trim(),
    },
];

async function seedDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB connected");

        await Car.deleteMany({});
        await Car.insertMany(sampleCars);
        await Car.syncIndexes();

        console.log("✅ Sample data inserted!");
    } catch (err) {
        console.error("❌ Error seeding DB:", err.message);
    } finally {
        await mongoose.connection.close();   // <-- await here
        process.exit(0);
    }
}

seedDB();