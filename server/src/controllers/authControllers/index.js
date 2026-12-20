import { PrismaClient } from '@prisma/client';
import { encryptPassword, comparePassword } from '../../utils/encryption/index.js'; // Ensure this path is correct according to your project structure
import { sendVerificationEmail, sendVerificationCode } from '../../utils/email/index.js';
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { OAuth2Client } from 'google-auth-library';

const prisma = new PrismaClient();


const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

export const googleAuthController = async (req, res) => {
    try {
        const { token } = req.body;


        if (!token) {
            return res.status(400).json({ error: 'Google token is required.' });
        }

        // Verify the Google token
        const ticket = await googleClient.verifyIdToken({
            idToken: token,
            audience: GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        const { email, name, sub: googleId } = payload;

        if (!email || !name) {
            return res.status(400).json({ error: 'Invalid Google token. User info missing.' });
        }

        // Check if the user already exists
        let user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Create a new user if they don't exist
            user = await prisma.user.create({
                data: {
                    email,
                    name,
                    verified: true, // Mark as verified since it's from Google
                    role: 'USER',
                },
            });
        }

        // Generate JWT token
        const jwtToken = jwt.sign(
            {
                userId: user.id,
                email: user.email,
                role: user.role,
            },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'Authentication successful',
            token: jwtToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error('Error in Google Auth Controller:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};


export const signupController = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return res.status(400).json({ error: 'User with this email already exists.' });
        }

        // Encrypt password
        const hashedPassword = await encryptPassword(password);

        // Generate verification token
        const verificationToken = crypto.randomBytes(32).toString('hex');

        // Create new user
        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                verificationToken,
                verified: false,
                role: 'USER',
            },
        });

        try {
            // Send verification email
            await sendVerificationEmail(email, verificationToken);
        } catch (emailError) {
            console.error('Error sending verification email:', emailError);

            // Delete the user if sending the email fails
            await prisma.user.delete({
                where: { id: newUser.id },
            });

            return res.status(500).json({
                error: 'Failed to send verification email. Please try again later.',
            });
        }

        return res.status(201).json({
            message: 'User registered successfully. Please check your email to verify your account.',
        });
    } catch (error) {
        console.error('Error signing up user:', error);
        res.status(500).json({ error: 'Failed to register user.' });
    }
};



// Secret key for signing the JWT (You can move this to environment variables for security)
const JWT_SECRET = process.env.JWT_SECRET;

export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        // Check if the user is verified
        if (!user.verified) {
            return res.status(400).json({ error: 'Account not verified. Please verify your email.' });
        }

        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        const token = jwt.sign(
            {
                userId: user.id,
                email: user.email,
                role: user.role,
            },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                name: user.name,
                email: user.email,
                role: user.role,
                id: user.id
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};





export const checkEmailController = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        // Check if the email is already registered
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return res.status(200).json({ message: 'Email is already registered', exists: true, verified: existingUser.verified });
        }

        return res.status(200).json({ message: 'Email is available for registration', exists: false });
    } catch (error) {
        console.error('Error checking email:', error);
        return res.status(200).json({ message: 'Email is available for registration', exists: false, verified: existingUser.verified });
    }
};




export const resendVerificationEmailController = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        // Find user by email
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.verified) {
            return res.status(400).json({ error: 'User is already verified' });
        }

        // Generate a new verification token
        const newVerificationToken = crypto.randomBytes(32).toString('hex');

        // Update user with the new verification token
        await prisma.user.update({
            where: { email },
            data: { verificationToken: newVerificationToken },
        });

        try {
            // Send the new verification email
            await sendVerificationEmail(email, newVerificationToken);
            res.status(200).json({
                message: 'Verification email sent successfully. Please check your email to verify your account.',
            });
        } catch (emailError) {
            console.error('Error sending verification email:', emailError);
            res.status(500).json({ error: 'Failed to send verification email. Please try again later.' });
        }
    } catch (error) {
        console.error('Error resending verification email:', error);
        res.status(500).json({ error: 'Failed to resend verification email.' });
    }
};




export const handleVerificationRequest = async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    // Check if the user exists by email
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      // If the user does not exist, the name is mandatory
      if (!name) {
        return res.status(400).json({ message: "Name is required for new users." });
      }

      // Create a new user
      user = await prisma.user.create({
        data: {
          email,
          name,
        },
      });
    }

    // Generate a verification code
    const verificationCode = crypto.randomBytes(3).toString('hex'); // Example: "1a2b3c"
    const verificationCodeExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes from now

    // Update the user with the verification code and expiry
    await prisma.user.update({
      where: { email },
      data: {
        verificationCode,
        verificationCodeExpiry,
      },
    });
console.log("Hellloo")
    // Send the verification code via email
    await sendVerificationCode(email, verificationCode);

    // Send response
    return res.status(200).json({
      message: "User created/updated successfully. Verification email sent.",
    });
  } catch (error) {
    console.error("Error in handleVerificationRequest:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};




export const verifyCodeController = async (req, res) => {
    try {
        const { email, verificationCode } = req.body;

        if (!email || !verificationCode) {
            return res.status(400).json({ error: 'Email and verification code are required.' });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(400).json({ error: 'User not found.' });
        }

        // Check if the verification code matches and is not expired
        if (
            user.verificationCode !== verificationCode ||
            !user.verificationCodeExpiry ||
            new Date() > user.verificationCodeExpiry
        ) {
            return res.status(400).json({ error: 'Invalid or expired verification code.' });
        }

        // Mark the user as verified and clear the verification code
        await prisma.user.update({
            where: { email },
            data: {
                verified: true,
                verificationCode: null,
                verificationCodeExpiry: null,
            },
        });

        // Generate a JWT token
        const token = jwt.sign(
            {
                userId: user.id,
                email: user.email,
                role: user.role,
            },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Respond with the token and user details
        return res.status(200).json({
            message: 'Verification successful. Login granted.',
            token,
            user: {
                name: user.name,
                email: user.email,
                role: user.role,
                id: user.id,
            },
        });
    } catch (error) {
        console.error('Error in verifyCodeController:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};
