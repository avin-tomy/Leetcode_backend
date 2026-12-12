const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const isCloudinaryConfigured = () => Boolean(
    process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
);

// Every solution video for a problem is uploaded under this folder (see generateUploadSignature).
const videoFolderFor = (problemId) => `leetcode-solutions/${problemId}/`;

// Best-effort removal of a video asset. Never throws: a Cloudinary hiccup shouldn't block
// deleting the database record, it should just be logged.
const destroyVideoAsset = async (publicId) => {
    if (!publicId || !isCloudinaryConfigured()) return;
    try {
        await cloudinary.uploader.destroy(publicId, { resource_type: 'video', invalidate: true });
    } catch (err) {
        console.error(`Failed to delete Cloudinary asset ${publicId}:`, err.message);
    }
};

module.exports = { cloudinary, isCloudinaryConfigured, videoFolderFor, destroyVideoAsset };
