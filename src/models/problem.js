const mongoose = require('mongoose');
const { Schema } = mongoose;
const { SUPPORTED_LANGUAGES } = require('../config/languages');
const { TOPICS } = require('../config/topics');

const problemSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    // Backward-compat for older documents/clients that used "tittle"
    tittle: {
        type: String,
        trim: true,
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['easy', 'medium', 'hard'],
    },
    description: {
        type: String,
        required: true,
    },
    visibleTestCases: [{
        input: { type: String, required: true },
        output: { type: String, required: true },
        explanation: { type: String, default: '' },
    }],
    hiddenTestCases: [{
        input: { type: String, required: true },
        output: { type: String, required: true },
    }],
    // One or more topic tags; the first is the problem's main topic.
    topics: {
        type: [{ type: String, enum: TOPICS }],
        validate: {
            validator: (topics) => Array.isArray(topics) && topics.length > 0 && new Set(topics).size === topics.length,
            message: 'A problem needs at least one topic, with no duplicates',
        },
    },
    // Legacy single topic from before problems could have several; read through topicsOf().
    topic: {
        type: String,
        enum: TOPICS,
    },
    // Position in the curated problem list (seeded problems); problems without one are listed last.
    order: {
        type: Number,
    },
    initialCode: [{
        language: { type: String, required: true, enum: SUPPORTED_LANGUAGES },
        templateCode: { type: String, required: true },
    }],
    referenceSolution: [{
        language: { type: String, required: true, enum: SUPPORTED_LANGUAGES },
        completeCode: { type: String, required: true },
    }],
    // Hidden per-language wrapper (imports, helper classes, main) that the user's code is inserted
    // into at run time. Never sent to non-admin users. See src/utils/codeAssembly.js.
    driverCode: {
        type: [{
            language: { type: String, required: true, enum: SUPPORTED_LANGUAGES },
            code: { type: String, required: true },
        }],
        default: [],
    },
    problemCreator: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
}, {
    timestamps: true,
});

// Ensure title is populated even if legacy "tittle" is provided
problemSchema.pre('validate', function () {
    if (!this.title && this.tittle) {
        this.title = this.tittle;
    }
    if (!this.tittle && this.title) {
        this.tittle = this.title;
    }
});

const Problem = mongoose.model('problem', problemSchema);

module.exports = Problem;
