import argon2 from 'argon2';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;


export const encryptPassword = async (plainPassword) => {
  try {
    const hashedPassword = await argon2.hash(plainPassword, {
      type: argon2.argon2id, 
    });
    return hashedPassword;
  } catch (err) {
    throw new Error('Password hashing failed');
  }
};

// Function to compare password (for login purposes)
export const comparePassword = async (plainPassword, hashedPassword) => {
  try {
    const isMatch = await argon2.verify(hashedPassword, plainPassword);
    return isMatch;
  } catch (err) {
    throw new Error('Password comparison failed');
  }
};



export const verifyToken = (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  // If there's no token, respond with access denied and verification status false
  if (!token) return res.status(401).json({ error: 'Access denied', verified: false });

  try {
    // Verify the token using the secret
    const verified = jwt.verify(token, JWT_SECRET);

    // Attach the token payload to the request
    req.user = verified;

    // Send response with verification status true
    return res.status(200).json({ message: 'Token verified successfully', verified: true });
    
  } catch (error) {
    // Respond with invalid token and verification status false
    return res.status(403).json({ error: 'Invalid token', verified: false });
  }
};