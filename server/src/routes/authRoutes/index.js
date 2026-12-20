import express from "express";
import { googleAuthController, signupController, loginController, resendVerificationEmailController, checkEmailController, handleVerificationRequest, verifyCodeController } from "../../controllers/authControllers/index.js";
import { verifyToken } from "../../utils/encryption/index.js";
import { verifyEmailController } from "../../utils/email/index.js";


const router = express.Router();

router.post("/google-login", googleAuthController);
router.post("/add-user", signupController);
router.post("/resend-verification", resendVerificationEmailController);
router.post("/check-user", checkEmailController);
router.get("/verify-email", verifyEmailController);
router.post("/login", loginController);
router.post("/verify-token", verifyToken);

router.post("/signin", handleVerificationRequest);
router.post("/verify-code", verifyCodeController);
export default router;




