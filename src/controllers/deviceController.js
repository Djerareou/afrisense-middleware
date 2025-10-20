import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Ajouter un device
export const addDevice = async (req, res) => {
  const { name, imei, userId } = req.body;
  try {
    const device = await prisma.device.create({
      data: { name, imei, userId }
    });
    res.json({ message: "Device ajouté", device });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lister devices d’un utilisateur
export const listDevices = async (req, res) => {
  const { userId } = req.params;
  try {
    const devices = await prisma.device.findMany({ where: { userId } });
    res.json(devices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
