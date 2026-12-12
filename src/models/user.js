const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20,
        trim: true,
    },
    lastName: {
        type: String,
        minLength: 3,
        maxLength: 20,
        trim: true,
    },
    emailId: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    userType: {
        type: String,
        required: true,
        enum: ['user', 'admin'],
        default: 'user',
    },
    problemsSolved: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: 'problem',
        }],
        default: [],
    },
}, {
    timestamps: true,
});

userSchema.post('findOneAndDelete', async function (user) {
    try {
        if (user?._id) {
            await mongoose.model('submission').deleteMany({ userId: user._id });
            // Solution videos are intentionally kept: they belong to the problem, not to the
            // admin who uploaded them, so deleting that admin's account shouldn't remove them.
        }
    } catch (err) {
        console.error('User cleanup error:', err.message);
    }
});

const User = mongoose.model('user', userSchema);

module.exports = User;
