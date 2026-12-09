// Import Mongoose schema and model methods
import { Schema, model } from 'mongoose';

// Define the structure of a note
const noteSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    content: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    // Associate each note with the user who created it
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

// Compile the schema into a Note model
const Note = model('Note', noteSchema);

// Export the Note model
export default Note;