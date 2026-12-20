import express from "express";
import { 
    getAboutPostsController, 
    getPreciousMomentsController, 
    getAboutPostById, 
    getPreciousMomentById, 
    getForumArticlesController, 
    getForumArticleById ,
    getEventById,
    getEventsController
} from "../../controllers/ghostControllers/index.js";

const router = express.Router();

// Routes to fetch all articles
router.get("/about-all", getAboutPostsController);
router.get("/precious-moments-all", getPreciousMomentsController);
router.get("/forum-all", getForumArticlesController); // New route to fetch all 'forum' articles
router.get("/event-all",getEventsController);


// Routes to fetch articles by ID
router.get("/about/:id", getAboutPostById);
router.get("/precious-moments/:id", getPreciousMomentById);
router.get("/forum/:id", getForumArticleById); // New route to fetch a single 'forum' article by ID
router.get("/event/:id",getEventById);

export default router;
