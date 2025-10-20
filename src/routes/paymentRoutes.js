import express from "express";
import { addPayment, listPayments } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/", addPayment);
router.get("/:userId", listPayments);

export default router;
