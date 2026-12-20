import express from 'express';
import { uploadRestaurants, getAllRestaurants, getRestaurantById } from "../../controllers/restaurantsControllers/index.js";

const router = express.Router();

router.post('/upload-data', uploadRestaurants);
router.get("/get-all", getAllRestaurants);
router.get("/get-one/:id", getRestaurantById);

export default router;
