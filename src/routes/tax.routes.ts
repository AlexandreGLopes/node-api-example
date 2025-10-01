import { Router } from "express";
import { TaxController } from "../controllers/tax.controller";

const router = Router();
const controller = new TaxController();

// a ordem pela qual registramos as rotas importam. Seguir pelas mais especificas primeir e depois as mais genéricas
router.get("/filtered", (req, res, next) => controller.getAll(req, res, next));
router.get("/all", (req, res, next) => controller.listAll(req, res, next));
router.patch("/:id/deactivate", (req, res, next) => controller.deactivate(req, res, next));
router.patch("/:id/activate", (req, res, next) => controller.activate(req, res, next));
router.delete("/:id", (req, res, next) => controller.delete(req, res, next));
router.get("/:id", (req, res, next) => controller.getById(req, res, next));
router.post("/", (req, res, next) => controller.create(req, res, next));
router.put("/", (req, res, next) => controller.update(req, res, next));

export default router;
