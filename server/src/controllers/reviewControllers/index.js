import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const addReviewController = async (req, res) => {
    try {
        const { data, entityId, rating, userId, userName } = req.body;

        console.log(req.body);

        // Dynamically create the entry in the specified model
        const createdEntry = await prisma.review.create({
            data: {
                data: data,
                entityId: entityId,
                rating: rating,
                userName: userName,
                userId: userId,
            },
        });

        res.status(201).json({
            message: `Entry created successfully!`,
            data: createdEntry,
        });
    } catch (error) {
        console.error(`Error creating entry:`, error);
        res.status(500).json({ error: `Failed to create entry.` });
    }
};


export const getReviewsByEntityIdController = async (req, res) => {
    try {
        const { entityId } = req.params;

        // Validate that the entityId is provided
        if (!entityId) {
            return res.status(400).json({ error: 'Please provide an entity ID.' });
        }

        // Fetch all reviews for the given entityId, sorted by updatedAt in descending order
        const reviews = await prisma.review.findMany({
            where: { entityId },
            orderBy: {
                updatedAt: 'desc',
            },
        });

        res.status(200).json({
            message: `Reviews for entity ID ${entityId} fetched successfully!`,
            data: reviews,
        });
    } catch (error) {
        console.error(`Error fetching reviews for entity ID ${req.params.entityId}:`, error);
        res.status(500).json({ error: `Failed to fetch reviews for entity ID ${req.params.entityId}.` });
    }
};