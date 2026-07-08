import { Router } from "express";
import { getProfileSummary, updateProfile } from "../controllers/profile.controller";
import { validateBody } from "../middleware/validate";
import { updateProfileSchema } from "../validation/profile.schema";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

router.use(requireAuth);
router.get("/", getProfileSummary);
router.put("/", validateBody(updateProfileSchema), updateProfile);

export default router;
