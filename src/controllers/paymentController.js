import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Ajouter paiement
export const addPayment = async (req, res) => {
  const { userId, amount, status, method } = req.body;
  try {
    const payment = await prisma.paymentHistory.create({
      data: { userId, amount, status, method }
    });
    res.json({ message: "Paiement enregistré", payment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Historique paiement
export const listPayments = async (req, res) => {
  const { userId } = req.params;
  try {
    const payments = await prisma.paymentHistory.findMany({ where: { userId } });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
