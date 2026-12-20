import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Controller for uploading restaurant data
export const uploadRestaurants = async (req, res) => {
  const restaurants = req.body; // Expecting an array of restaurant objects

  if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return res.status(400).json({ error: 'Please provide an array of restaurant data.' });
  }

  try {
    // Uploading each restaurant entry
    const createdRestaurants = await prisma.restaurant.createMany({
      data: restaurants.map(restaurant => ({
        name: restaurant.name,
        ratings: restaurant.ratings ?? null,
        priceForOne: restaurant.priceForOne ?? null,
        contact: restaurant.contact ?? null,
        location: restaurant.location ?? null,
        foodType: restaurant.foodType ?? null,
        cuisines: restaurant.cuisines ?? null,
        openingTime: restaurant.openingTime ?? null,
        closingTime: restaurant.closingTime ?? null,
        mapLink: restaurant.mapLink ?? null,
        images:restaurant.images ?? [],
        menuImages:restaurant.menuImages ?? []
      })),
      skipDuplicates: true // Avoids adding duplicate entries based on unique constraints
    });

    res.status(201).json({
      message: 'Restaurants uploaded successfully!',
      data: createdRestaurants,
    });
  } catch (error) {
    console.error('Error uploading restaurants:', error);
    res.status(500).json({ error: 'Failed to upload restaurants.' });
  }
};


export const getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await prisma.restaurant.findMany();

    res.status(200).json({
      message: 'Restaurants fetched successfully!',
      data: restaurants,
    });
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Failed to fetch restaurants.' });
  }
};




export const getRestaurantById = async (req, res) => {
  const { id } = req.params; 

  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found.' });
    }

    res.status(200).json({
      message: 'Restaurant fetched successfully!',
      data: restaurant,
    });
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ error: 'Failed to fetch restaurant.' });
  }
};

