import { Router } from "express";
import { downloadReport } from "../controllers/report.controller";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

router.use(requireAuth);
router.get("/:id/report", downloadReport);

export default router;
