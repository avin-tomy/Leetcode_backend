const mongoose = require('mongoose');
const { Schema } = mongoose;

const videoSchema = new Schema({
    problemId: {
        type: Schema.Types.ObjectId,
        ref: 'problem',
        required: true,
        unique: true, // one video per problem
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    publicId: {
        type: String,
        required: true,
        unique: true
    },
    secureUrl: {
        type: String,
        required: true
    },
    thumbnailUrl: {
        type: String
    },
    duration: {
        type: Number,
        required: true,
        default: 0,
    }
}, {
    timestamps: true
});

const SolutionVideo = mongoose.model('solutionVideo', videoSchema);

module.exports = SolutionVideo;
