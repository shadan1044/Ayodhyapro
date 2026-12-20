import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
import { sendQuestionNotificationEmail, sendAnswerNotificationEmail } from '../../utils/email/index.js';


export const askQuestionController = async (req, res) => {
    try {
        const { userId, doubt } = req.body;

        if (!userId || !doubt) {
            return res.status(400).json({ error: 'User ID and doubt are required.' });
        }

        // Fetch the user's name from the database
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        // Create the question in the database
        const newQuestion = await prisma.question.create({
            data: {
                doubt,
                editedTime: new Date(),
                userId: user.id,
            },
        });

        // Send notification email to the admin
        await sendQuestionNotificationEmail(user.name, doubt);

        res.status(201).json({
            message: 'Question asked successfully.',
            question: {
                ...newQuestion,
                user: {
                    name: user.name,
                },
            },
        });
    } catch (error) {
        console.error('Error asking question:', error);
        res.status(500).json({ error: 'Failed to ask question.' });
    }
};


export const getAllQuestionsController = async (req, res) => {
    const { id } = req.params;
    try {
        // Fetch the user's role based on the provided user ID
        const user = await prisma.user.findUnique({
            where: { id },
            select: { role: true },
        });

        // Check if user exists
        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        // If the user is a superuser, fetch all questions, else fetch questions for the specific user ID
        const questions = await prisma.question.findMany({
            where: user.role === 'SUPERUSER' ? {} : { userId: id },
            include: {
                user: {
                    select: { name: true },
                },
            },
        });

        return res.status(200).json({
            message: 'Questions fetched successfully.',
            questions,
        });
    } catch (error) {
        console.error('Error fetching questions:', error);
        res.status(500).json({ error: 'Failed to fetch questions.' });
    }
};



export const answerQuestionController = async (req, res) => {
    try {
        const { questionId, answer, userId } = req.body;

        if (!questionId || !answer || !userId) {
            return res.status(400).json({ error: 'Question ID, answer, and user ID are required.' });
        }

        // Verify if the user has SUPERUSER role
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        if (user.role !== 'SUPERUSER') {
            return res.status(403).json({ error: 'Permission denied. Only SUPERUSER can answer questions.' });
        }

        // Find the question and its user's email
        const question = await prisma.question.findUnique({
            where: { id: questionId },
            include: { user: { select: { email: true } } }, // Include user's email
        });

        if (!question) {
            return res.status(404).json({ error: 'Question not found.' });
        }

        // Update the question with the answer and answeredTime
        const updatedQuestion = await prisma.question.update({
            where: { id: questionId },
            data: {
                answer,
                answeredTime: new Date(),
            },
        });

        // Send notification email to the user who asked the question
        await sendAnswerNotificationEmail(question.user.email, question.doubt);

        return res.status(200).json({
            message: 'Question answered successfully.',
            question: updatedQuestion,
        });
    } catch (error) {
        console.error('Error answering question:', error);
        res.status(500).json({ error: 'Failed to answer question.' });
    }
};




export const editQuestionController = async (req, res) => {
    try {
        const { questionId, doubt, userId } = req.body;

        if (!questionId || !doubt || !userId) {
            return res.status(400).json({ error: 'Question ID, doubt, and user ID are required.' });
        }

        // Verify if the question exists
        const question = await prisma.question.findUnique({
            where: { id: questionId },
            include: { user: { select: { email: true, name: true } } }, // Include user's email and name
        });

        if (!question) {
            return res.status(404).json({ error: 'Question not found.' });
        }

        // Check if the user is the owner of the question or a SUPERUSER
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        if (userId !== question.userId) {
            return res.status(403).json({ error: 'Permission denied. Only the owner can edit this question.' });
        }

        // Update the question with the new doubt and editedTime
        const updatedQuestion = await prisma.question.update({
            where: { id: questionId },
            data: {
                doubt,
                editedTime: new Date(),
            },
        });

        // Send a notification email for the edited question
        await sendQuestionNotificationEmail(question.user.name, doubt);

        return res.status(200).json({
            message: 'Question edited successfully.',
            question: updatedQuestion,
        });
    } catch (error) {
        console.error('Error editing question:', error);
        res.status(500).json({ error: 'Failed to edit question.' });
    }
};