import prisma from "../prismaClient.js";

// Ajouter une geofence
export const addGeoFence = async (req, res) => {
  try {
    const { deviceId, name, latitude, longitude, radius } = req.body;

    const geoFence = await prisma.geoFence.create({
      data: { deviceId, name, latitude, longitude, radius }
    });

    res.status(201).json(geoFence);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la création de la GeoFence." });
  }
};

// Lister les geofences pour un device
export const listGeoFences = async (req, res) => {
  try {
    const { deviceId } = req.params;
    const geofences = await prisma.geoFence.findMany({
      where: { deviceId }
    });

    res.json(geofences);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la récupération des GeoFences." });
  }
};

// Supprimer une geofence
export const deleteGeoFence = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.geoFence.delete({ where: { id } });
    res.json({ message: "GeoFence supprimée avec succès." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la suppression de la GeoFence." });
  }
};
