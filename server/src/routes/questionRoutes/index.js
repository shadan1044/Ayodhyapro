import express from "express";
import { askQuestionController, getAllQuestionsController,answerQuestionController,editQuestionController } from "../../controllers/questionControllers/index.js";


const router = express.Router();


router.post("/ask", askQuestionController);
router.get("/get-all/:id", getAllQuestionsController);
router.post("/answer",answerQuestionController);
router.put("/edit",editQuestionController);

export default router;




