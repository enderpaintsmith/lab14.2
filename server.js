import 'dotenv/config';
import express from 'express';
import connectDB from './config/connection.js';
import routes from './routes/index.js';

// Initialize the Express application
const app = express();

// Use the environment port or default to 3001
const PORT = process.env.PORT || 3002;

// Middleware to parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON request bodies
app.use(express.json());

// Mount the main application router
app.use(routes);

// Establish the database connection before starting the server
await connectDB();

// Start listening for incoming requests
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});