import express from "express";
import { addDevice, listDevices } from "../controllers/deviceController.js";

const router = express.Router();

router.post("/", addDevice);
router.get("/:userId", listDevices);

export default router;
