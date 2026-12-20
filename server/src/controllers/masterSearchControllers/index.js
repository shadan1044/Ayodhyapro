import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();



export const masterSearchController = async (req, res) => {
    try {
        const { searchTerm } = req.query;

        if (!searchTerm) {
            return res.status(400).json({ error: 'Please provide a search term.' });
        }


        // Search in Restaurant model
        const restaurants = await prisma.restaurant.findMany({
            where: {
                name: {
                    contains: searchTerm,
                    mode: 'insensitive',
                },
            },
        });

        // Search in NearbyPlace model
        const nearbyPlaces = await prisma.nearbyPlace.findMany({
            where: {
                name: {
                    contains: searchTerm,
                    mode: 'insensitive',
                },
            },
        });

        // Search in Hotel model
        const hotels = await prisma.hotel.findMany({
            where: {
                name: {
                    contains: searchTerm,
                    mode: 'insensitive',
                },
            },
        });

        // Combine results
        const results = {
            restaurants,
            nearbyPlaces,
            hotels,
        };

        res.status(200).json(results);
    } catch (error) {
        console.error(`Error performing search:`, error);
        res.status(500).json({ error: `Failed to perform search.` });
    }
};