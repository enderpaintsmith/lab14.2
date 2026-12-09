// Import Mongoose to establish the database connection
import mongoose from 'mongoose';

// Load environment variables before accessing MONGO_URI
import 'dotenv/config';

// Define an asynchronous database connection function
const connectDB = async () => {
    try {
        // Connect to MongoDB using the URI from .env
        await mongoose.connect(process.env.MONGO_URI);

        console.log('Successfully connected to MongoDB');

    } catch (error) {
        // Log connection errors for debugging
        console.error('Database connection failed:', error.message);

        // Stop the application if the connection fails
        process.exit(1);
    }
};

// Export the connection function for server.js
export default connectDB;