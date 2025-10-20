import express from "express";
import {
  addSubscription,
  listSubscriptions,
  deactivateSubscription,
} from "../controllers/subscriptionController.js";

const router = express.Router();

// 🔹 Routes
router.get("/:userId", listSubscriptions);          // Lister abonnements d'un utilisateur
router.post("/", addSubscription);                 // Ajouter un nouvel abonnement
router.put("/:id/deactivate", deactivateSubscription); // Désactiver un abonnement

export default router;
