import { Router } from "express";
import { createPrediction } from "../controllers/predict.controller";
import { validateBody } from "../middleware/validate";
import { predictSchema } from "../validation/predict.schema";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

router.use(requireAuth);
router.post("/", validateBody(predictSchema), createPrediction);

export default router;
