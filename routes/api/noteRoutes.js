// Import Express, the Note model, and authentication middleware
import express from 'express';
import { Note } from '../../models/index.js';
import { authMiddleware } from '../../utils/auth.js';

// Create the notes router
const router = express.Router();

// Require authentication for all note endpoints
router.use(authMiddleware);


// READ ALL — GET /api/notes
router.get('/', async (req, res) => {
    try {
        // Only retrieve notes owned by the authenticated user
        const notes = await Note.find({
            user: req.user._id
        });

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// CREATE — POST /api/notes
router.post('/', async (req, res) => {
    try {
        // Extract the allowed fields from the request body
        const { title, content } = req.body;

        // Create a note and assign ownership to the logged-in user
        const note = await Note.create({
            title,
            content,
            user: req.user._id
        });

        res.status(201).json(note);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// UPDATE — PUT /api/notes/:id
router.put('/:id', async (req, res) => {
    try {
        // Find the note using the ID from the URL
        const note = await Note.findById(req.params.id);

        // Check whether the note exists
        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            });
        }

        // Verify that the authenticated user owns the note
        if (note.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: 'User is not authorized to update this note.'
            });
        }

        // Extract only the fields that users are allowed to update
        const { title, content } = req.body;

        // Update the fields that were provided
        if (title !== undefined) {
            note.title = title;
        }

        if (content !== undefined) {
            note.content = content;
        }

        // Save the updated note to the database
        await note.save();

        res.status(200).json(note);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// DELETE — DELETE /api/notes/:id
router.delete('/:id', async (req, res) => {
    try {
        // Find the note using its ID
        const note = await Note.findById(req.params.id);

        // Check whether the note exists
        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            });
        }

        // Verify ownership before allowing deletion
        if (note.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: 'User is not authorized to delete this note.'
            });
        }

        // Delete the note after authorization succeeds
        await note.deleteOne();

        res.status(200).json({
            message: 'Note deleted!'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Export the notes router
export default router;