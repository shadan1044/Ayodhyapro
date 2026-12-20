import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Controller for uploading nearby places data
export const uploadNearby = async (req, res) => {
  const nearby = req.body; // Expecting an array of nearby places objects

  if (!Array.isArray(nearby) || nearby.length === 0) {
    return res.status(400).json({ error: 'Please provide an array of nearby places data.' });
  }

  try {
    // Uploading each nearby places entry
    const createdNearby = await prisma.nearbyPlace.createMany({
      data: nearby.map(nearby => ({
        name: nearby.name,
        rating: nearby.rating ?? null,
        location: nearby.location ?? null,
        openingTime: nearby.openingTime ?? null,
        closingTime: nearby.closingTime ?? null,
        mapLink: nearby.mapLink ?? null,
        images: nearby.images ?? null,
        distanceFromMandir: nearby.distanceFromMandir ?? null,
        daysOpen: nearby.daysOpen ?? null,
      })),
      skipDuplicates: true // Avoids adding duplicate entries based on unique constraints
    });

    res.status(201).json({
      message: 'Nearby Places uploaded successfully!',
      data: createdNearby,
    });
  } catch (error) {
    console.error('Error uploading nearby places:', error);
    res.status(500).json({ error: 'Failed to upload nearby places.' });
  }
};


export const getAllNearby = async (req, res) => {
  try {
    const nearby = await prisma.nearbyPlace.findMany();

    res.status(200).json({
      message: 'Nearby places fetched successfully!',
      data: nearby,
    });
  } catch (error) {
    console.error('Error fetching nearby places:', error);
    res.status(500).json({ error: 'Failed to fetch nearby places.' });
  }
};




export const getNearbyById = async (req, res) => {
  const { id } = req.params; 

  try {
    const nearby = await prisma.nearbyPlace.findUnique({
      where: { id },
    });

    if (!nearby) {
      return res.status(404).json({ error: 'Nearby place not found.' });
    }

    res.status(200).json({
      message: 'Nearby place fetched successfully!',
      data: nearby,
    });
  } catch (error) {
    console.error('Error fetching nearby place:', error);
    res.status(500).json({ error: 'Failed to fetch nearby place.' });
  }
};

