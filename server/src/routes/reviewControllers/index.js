import express from 'express';
import { addReviewController, getReviewsByEntityIdController } from '../../controllers/reviewControllers/index.js';

const router = express.Router();

router.post("/add", addReviewController);
router.get("/reviews/:entityId", getReviewsByEntityIdController);

export default router;