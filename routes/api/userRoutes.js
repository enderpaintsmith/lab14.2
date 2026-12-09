// Import Express, the User model, and JWT signing function
import express from 'express';
import { User } from '../../models/index.js';
import { signToken } from '../../utils/auth.js';

// Create a router for user authentication
const router = express.Router();


// REGISTER — POST /api/users/register
router.post('/register', async (req, res) => {
    try {
        // Extract the registration information
        const { username, email, password } = req.body;

        // Create the user and hash their password
        const user = await User.create({
            username,
            email,
            password
        });

        // Generate an authentication token
        const token = signToken(user);

        // Return user information without the password hash
        res.status(201).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        // Handle duplicate usernames or emails
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Username or email already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});


// LOGIN — POST /api/users/login
router.post('/login', async (req, res) => {
    try {
        // Extract the login credentials
        const { email, password } = req.body;

        // Check that both credentials were provided
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Find the user by their email address
        const user = await User.findOne({ email });

        // Reject the request if the user does not exist
        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Compare the password with the stored hash
        const correctPw = await user.isCorrectPassword(password);

        // Reject incorrect passwords
        if (!correctPw) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate an authentication token
        const token = signToken(user);

        // Return the token and safe user information
        res.status(200).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: 'Login failed'
        });
    }
});

// Export the user router
export default router;