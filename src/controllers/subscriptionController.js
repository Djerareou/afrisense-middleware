import prisma from "../prismaClient.js";

// 🔹 Lister les abonnements d’un utilisateur
export const listSubscriptions = async (req, res) => {
  try {
    const subscriptions = await prisma.subscription.findMany({
      where: { userId: req.params.userId },
    });
    res.json(subscriptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// 🔹 Ajouter un nouvel abonnement
export const addSubscription = async (req, res) => {
  const { userId, planName, amountPerDay } = req.body;
  try {
    const subscription = await prisma.subscription.create({
      data: { userId, planName, amountPerDay },
    });
    res.status(201).json(subscription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création" });
  }
};

// 🔹 Désactiver un abonnement
export const deactivateSubscription = async (req, res) => {
  const { id } = req.params;
  try {
    const subscription = await prisma.subscription.update({
      where: { id },
      data: { isActive: false },
    });
    res.json(subscription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la désactivation" });
  }
};
