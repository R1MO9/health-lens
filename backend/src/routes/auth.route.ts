import { Router } from "express";
import { login, logout, me, signup } from "../controllers/auth.controller";
import { validateBody } from "../middleware/validate";
import { loginSchema, signupSchema } from "../validation/auth.schema";
import { requireAuth } from "../middleware/requireAuth";
import { loginRateLimiter } from "../middleware/rateLimit";

const router = Router();

router.post("/signup", validateBody(signupSchema), signup);
router.post("/login", loginRateLimiter, validateBody(loginSchema), login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);

export default router;
