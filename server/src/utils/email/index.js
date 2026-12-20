import nodemailer from 'nodemailer';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.zeptomail.in",
  port: Number(process.env.SMTP_PORT || 587),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});


export const sendVerificationEmail = async (email, token) => {
  const verificationUrl = `${process.env.BACKEND_URL}/api/v1/auth/verify-email?token=${token}`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Email Verification',
      html: `
        <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; background-color: #ffffff; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); overflow: hidden;">
          <div style="background-color: #EF6307; color: #ffffff; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">Verify Your Email</h2>
          </div>
          <div style="padding: 20px; color: #333;">
            <p style="font-size: 16px; line-height: 1.5; color: #333;">
              Thank you for signing up with Ayodhya Pro. Please verify your email by clicking the link below to activate your account.
            </p>
            <div style="text-align: center; margin-top: 20px;">
              <a href="${verificationUrl}" style="display: inline-block; padding: 12px 20px; background-color: #EF6307; color: #ffffff; font-weight: bold; text-decoration: none; border-radius: 5px;">Verify Email</a>
            </div>
            <p style="font-size: 14px; line-height: 1.5; color: #777; margin-top: 20px;">
              If you didn’t request this email, please ignore it. The link will expire shortly for security reasons.
            </p>
          </div>
          <div style="background-color: #f4f4f4; padding: 10px; text-align: center; font-size: 12px; color: #777;">
            <p style="margin: 0;">Ayodhya Pro © 2024. All rights reserved.</p>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw new Error('Failed to send verification email');
  }
};


export const verifyEmailController = async (req, res) => {
  try {
    const { token } = req.query;

    // Check if token is provided
    if (!token) {
      return res.status(400).json({ error: 'Verification token is missing.' });
    }

    // Find user with the provided verification token
    const user = await prisma.user.findUnique({
      where: { verificationToken: token },
    });

    // If no user found with the token
    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired verification token.' });
    }

    // Update user's verified status and clear the verification token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        verified: true,
        verificationToken: null,
      },
    });

    return res.status(200).json({ message: 'Email verified successfully. You can now log in.' });
  } catch (error) {
    console.error('Error verifying email:', error);
    res.status(500).json({ error: 'Failed to verify email.' });
  }
};


export const sendQuestionNotificationEmail = async (userName, doubt) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.ADMIN_EMAIL,
      subject: 'New Question Asked',
      html: `
        <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; background-color: #ffffff; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); overflow: hidden;">
          <div style="background-color: #EF6307; color: #ffffff; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">New Question Notification</h2>
          </div>
          <div style="padding: 20px; color: #333;">
            <h4 style="color: #EF6307; font-size: 18px;">Question from ${userName}:</h4>
            <p style="font-size: 16px; line-height: 1.5; margin: 10px 0;">${doubt}</p>
            <p style="font-size: 16px; line-height: 1.5; color: #333;">
              Please review this question in the admin dashboard to provide a response.
            </p>
            <div style="text-align: center; margin-top: 20px;">
              <a href="https://ayodhyapro.com/forum" style="display: inline-block; padding: 12px 20px; background-color: #EF6307; color: #ffffff; font-weight: bold; text-decoration: none; border-radius: 5px;">Go to Admin Dashboard</a>
            </div>
          </div>
          <div style="background-color: #f4f4f4; padding: 10px; text-align: center; font-size: 12px; color: #777;">
            <p style="margin: 0;">Ayodhya Pro © 2024. All rights reserved.</p>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error('Error sending question notification email:', error);
    throw new Error('Failed to send question notification email');
  }
};



export const sendAnswerNotificationEmail = async (email, question) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email, // User's email who asked the question
      subject: 'Your Question Has Been Answered',
      html: `
        <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; background-color: #ffffff; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); overflow: hidden;">
          <div style="background-color: #EF6307; color: #ffffff; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">Your Question Has Been Answered</h2>
          </div>
          <div style="padding: 20px; color: #333;">
            <h4 style="color: #EF6307; font-size: 18px;">Question:</h4>
            <p style="font-size: 16px; line-height: 1.5; margin: 10px 0;">${question}</p>
            <p style="font-size: 16px; line-height: 1.5; color: #333;">
              Your question has been answered. Please visit our website to see the response.
            </p>
            <div style="text-align: center; margin-top: 20px;">
              <a href="https://ayodhyapro.com/forum" style="display: inline-block; padding: 12px 20px; background-color: #EF6307; color: #ffffff; font-weight: bold; text-decoration: none; border-radius: 5px;">Visit Ayodhya Pro</a>
            </div>
          </div>
          <div style="background-color: #f4f4f4; padding: 10px; text-align: center; font-size: 12px; color: #777;">
            <p style="margin: 0;">Ayodhya Pro © 2024. All rights reserved.</p>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error('Error sending answer notification email:', error);
    throw new Error('Failed to send answer notification email');
  }
};



export const sendVerificationCode = async (email, verificationCode) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Your Verification Code',
      html: `
        <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; background-color: #ffffff; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); overflow: hidden;">
          <div style="background-color: #EF6307; color: #ffffff; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">Verification Code</h2>
          </div>
          <div style="padding: 20px; color: #333;">
            <p style="font-size: 16px; line-height: 1.5; color: #333;">
              Use the code below to verify your email address. This code is valid for 5 minutes.
            </p>
            <div style="text-align: center; margin-top: 20px;">
              <span style="display: inline-block; padding: 12px 20px; background-color: #EF6307; color: #ffffff; font-weight: bold; font-size: 18px; border-radius: 5px;">${verificationCode}</span>
            </div>
            <p style="font-size: 14px; line-height: 1.5; color: #777; margin-top: 20px;">
              If you didn’t request this email, please ignore it. The code will expire shortly for security reasons.
            </p>
          </div>
          <div style="background-color: #f4f4f4; padding: 10px; text-align: center; font-size: 12px; color: #777;">
            <p style="margin: 0;">Ayodhya Pro © 2024. All rights reserved.</p>
          </div>
        </div>
      `,
    });
    console.log(`Verification code sent to ${email}`);
  } catch (error) {
    console.error('Error sending verification code:', error);
    throw new Error('Failed to send verification code');
  }
};