import express from 'express';
import { uploadHotels, getAllHotels, getHotelById } from "../../controllers/hotelControllers/index.js";

const router = express.Router();

router.post('/upload-data', uploadHotels);
router.get("/get-all", getAllHotels);
router.get("/get-one/:id", getHotelById);

export default router;
