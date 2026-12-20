import express from 'express';
import { uploadNearby, getAllNearby, getNearbyById } from "../../controllers/nearbyControllers/index.js";

const router = express.Router();

router.post('/upload-data', uploadNearby);
router.get("/get-all", getAllNearby);
router.get("/get-one/:id", getNearbyById);

export default router;
