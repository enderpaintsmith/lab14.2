// Import JWT to create and verify authentication tokens
import jwt from 'jsonwebtoken';

// Load environment variables
import 'dotenv/config';

// Retrieve the secret from .env
const secret = process.env.JWT_SECRET;

// Set the token expiration time
const expiration = '2h';

// Middleware to authenticate incoming requests
export const authMiddleware = (req, res, next) => {

    // Retrieve the Authorization header
    const authHeader = req.headers.authorization;

    // Check that a Bearer token was provided
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'You must be logged in to do that.'
        });
    }

    // Extract the token from the Authorization header
    const token = authHeader.split(' ')[1];

    try {
        // Verify the token using our JWT secret
        const { data } = jwt.verify(token, secret, {
            algorithms: ['HS256'],
            maxAge: expiration
        });

        // Attach the authenticated user's data to the request
        req.user = data;

    } catch (error) {
        // Reject invalid or expired tokens
        return res.status(401).json({
            message: 'Invalid token.'
        });
    }

    // Continue to the requested route
    next();
};

// Generate a JWT after registration or login
export const signToken = ({ username, email, _id }) => {

    // Define the information stored in the token
    const payload = { username, email, _id };

    // Sign and return the token
    return jwt.sign({ data: payload }, secret, {
        algorithm: 'HS256',
        expiresIn: expiration
    });
};