import express from 'express';
import { masterSearchController } from '../../controllers/masterSearchControllers/index.js';

const router = express.Router();

router.get("/search", masterSearchController);

export default router;