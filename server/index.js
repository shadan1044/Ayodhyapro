import "dotenv/config";
import express from "express";
import cors from "cors";

import morgan from "morgan";
import restaurantsRoutes from "./src/routes/restaurantsRoutes/index.js";
import nearbyRoutes from "./src/routes/nearbyRoutes/index.js";
import hotelRoutes from "./src/routes/hotelRoutes/index.js";
import authRoutes from "./src/routes/authRoutes/index.js";
import reviewRoutes from "./src/routes/reviewControllers/index.js";
import questionRoutes from "./src/routes/questionRoutes/index.js";
import ghostRoutes from "./src/routes/ghostRoutes/index.js";
import masterSearchRoutes from "./src/routes/masterSearchRoutes/index.js";



const PORT = process.env.PORT || 8090;
const app = express();


app.use(morgan('dev'));
app.use(express.json());

app.use(cors());


app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/restaurants", restaurantsRoutes);
app.use("/api/v1/nearby", nearbyRoutes);
app.use("/api/v1/hotel", hotelRoutes);
app.use("/api/v1/review", reviewRoutes);
app.use("/api/v1/questions",questionRoutes);
app.use("/api/v1/ghost",ghostRoutes);
app.use("/api/v1/mastersearch",masterSearchRoutes);


app.listen(PORT, () => {
    console.log(`The server is running on port ${PORT}`)
});