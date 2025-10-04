import { Router } from "express";
import { TaxController } from "../controllers/tax.controller";

const router = Router();
const controller = new TaxController();

router.post("/prefetch", (req, res, next) => controller.prefetch(req, res, next));

export default router;
