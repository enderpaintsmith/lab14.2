// Import Mongoose schema and model methods
import { Schema, model } from 'mongoose';

// Import bcrypt for password hashing
import bcrypt from 'bcrypt';

// Define the structure and validation rules for a user
const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        match: [/.+@.+\..+/, 'Must use a valid email address']
    },

    password: {
        type: String,
        required: true,
        minlength: 5
    }
});

// Hash the password before saving the user
userSchema.pre('save', async function () {

    // Only hash the password if it is new or modified
    if (this.isNew || this.isModified('password')) {
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
    }
});

// Compare the submitted password with the stored hash
userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

// Compile the schema into a User model
const User = model('User', userSchema);

// Export the User model
export default User;