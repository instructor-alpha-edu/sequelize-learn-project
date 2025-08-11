import { Router } from "express";
import OrderController from "../controllers/order.controller.js";

const router = Router();

router.get("/", OrderController.getAll);
router.post("/", OrderController.create);

export default router;
