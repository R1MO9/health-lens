import { Router } from "express";
import { getHistoryDetail, listHistory } from "../controllers/history.controller";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

router.use(requireAuth);
router.get("/", listHistory);
router.get("/:id", getHistoryDetail);

export default router;
