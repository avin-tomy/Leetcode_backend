const mongoose = require('mongoose');
const Problem = require('../models/problem');
const SolutionVideo = require('../models/solutionVideo');
const { cloudinary, isCloudinaryConfigured, videoFolderFor, destroyVideoAsset } = require('../config/cloudinary');

const ensureCloudinaryConfig = () => {
    if (!isCloudinaryConfigured()) {
        const err = new Error('Cloudinary is not configured');
        err.status = 500;
        throw err;
    }
};

const generateUploadSignature = async (req, res) => {
    try {
        ensureCloudinaryConfig();
        const { problemId } = req.params;

        const problem = await Problem.findById(problemId).select('_id');
        if (!problem) {
            return res.status(404).json({ error: 'Problem not found' });
        }

        const timestamp = Math.round(new Date().getTime() / 1000);
        const publicId = `${videoFolderFor(problemId)}${timestamp}`;

        const uploadParams = {
            timestamp,
            public_id: publicId,
        };

        const signature = cloudinary.utils.api_sign_request(uploadParams, process.env.CLOUDINARY_API_SECRET);

        return res.status(200).json({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            signature,
            timestamp,
            public_id: publicId,
            upload_url: `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/video/upload`
        });
    } catch (err) {
        console.error('Generate upload signature error:', err.message);
        return res.status(err.status || 500).json({ error: err.message || 'Failed to generate upload credentials' });
    }
};

const saveVideoMetadata = async (req, res) => {
    try {
        ensureCloudinaryConfig();
        const { problemId, publicId } = req.body;
        const userId = req.result._id;

        if (!problemId || !publicId) {
            return res.status(400).json({ error: 'problemId and publicId are required' });
        }
        if (!mongoose.isValidObjectId(problemId)) {
            return res.status(400).json({ error: 'Invalid problemId' });
        }
        // The signed upload put the video under this problem's folder; anything else is
        // either a mistake or an attempt to attach some other asset to this problem.
        if (typeof publicId !== 'string' || !publicId.startsWith(videoFolderFor(problemId))) {
            return res.status(400).json({ error: 'publicId does not belong to this problem' });
        }

        const problem = await Problem.findById(problemId).select('_id');
        if (!problem) {
            return res.status(404).json({ error: 'Problem not found' });
        }

        const cloudinaryResource = await cloudinary.api.resource(publicId, { resource_type: 'video' });
        if (!cloudinaryResource) {
            return res.status(400).json({ error: 'Video not found on Cloudinary' });
        }
        // URL and duration come from Cloudinary itself, not the client.
        const secureUrl = cloudinaryResource.secure_url;
        const duration = cloudinaryResource.duration || 0;

        // Enforce one video per problem: replace existing record (and delete old asset)
        const existingVideo = await SolutionVideo.findOne({ problemId });
        if (existingVideo) {
            if (existingVideo.publicId !== publicId) {
                await destroyVideoAsset(existingVideo.publicId);
            }
            existingVideo.userId = userId;
            existingVideo.publicId = publicId;
            existingVideo.secureUrl = secureUrl;
            existingVideo.thumbnailUrl = cloudinary.url(`${cloudinaryResource.public_id}.jpg`, { resource_type: 'video' });
            existingVideo.duration = duration;
            await existingVideo.save();

            return res.status(200).json({
                message: 'Video solution updated successfully',
                videoSolution: {
                    id: existingVideo._id,
                    thumbnailUrl: existingVideo.thumbnailUrl,
                    duration: existingVideo.duration,
                    uploadedAt: existingVideo.createdAt
                }
            });
        }

        const thumbnailUrl = cloudinary.url(`${cloudinaryResource.public_id}.jpg`, { resource_type: 'video' });
        const video = await SolutionVideo.create({
            problemId,
            userId,
            publicId,
            secureUrl,
            thumbnailUrl,
            duration,
        });

        return res.status(201).json({
            message: 'Video solution saved successfully',
            videoSolution: {
                id: video._id,
                thumbnailUrl: video.thumbnailUrl,
                duration: video.duration,
                uploadedAt: video.createdAt
            }
        });
    } catch (err) {
        console.error('Save video metadata error:', err.message);
        if (err.http_code === 404) {
            return res.status(400).json({ error: 'Video not found on Cloudinary' });
        }
        return res.status(500).json({ error: 'Failed to save video metadata' });
    }
};

const deleteVideo = async (req, res) => {
    try {
        ensureCloudinaryConfig();
        const { problemId } = req.params;

        const video = await SolutionVideo.findOneAndDelete({ problemId });
        if (!video) {
            return res.status(404).json({ error: 'Video not found' });
        }

        await destroyVideoAsset(video.publicId);
        return res.status(200).json({ message: 'Video deleted successfully' });
    } catch (err) {
        console.error('Delete video error:', err.message);
        return res.status(err.status || 500).json({ error: err.message || 'Failed to delete video' });
    }
};

module.exports = { generateUploadSignature, saveVideoMetadata, deleteVideo };
