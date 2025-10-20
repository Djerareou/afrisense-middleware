import express from "express";
import { addGeoFence, listGeoFences, deleteGeoFence } from "../controllers/geoFenceController.js";

const router = express.Router();

// Ajouter une geofence
router.post("/", addGeoFence);

// Lister toutes les geofences d’un device
router.get("/:deviceId", listGeoFences);

// Supprimer une geofence
router.delete("/:id", deleteGeoFence);

export default router;
