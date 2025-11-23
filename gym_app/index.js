const express = require("express");
const app = express();
const cors = require('cors');
require('dotenv').config();
const cookieParser = require('cookie-parser');
const connectDB = require('./gym_app/db/db.js');
const userRoute = require("./gym_app/routes/authRoutes.js");

connectDB();
app.use(express.json());
app.use(cookieParser());
// const allowedOrigins = [
//   "http://localhost:5173",
//   "http://localhost:4000",
//   "http://192.168.100.201:5173",
//   "http://192.168.31.177:5173",
// ];
const corsOptions = {
    origin: '*',
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    optionsSuccessStatus: 204
};
app.use(cors(corsOptions));


app.use("/api/user", userRoute);
const PORT = 5000;
app.listen(PORT, ()=> console.log(`application running on port ${PORT}`));
