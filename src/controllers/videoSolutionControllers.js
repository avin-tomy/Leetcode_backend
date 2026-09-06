const cloudinary = require('cloudinary').v2;
const Problem = require('../models/problem');
const SolutionVideo = require('../models/solutionVideo');

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})

const generateUploadSignature = async (req,res)=>{
try{
    const { problemId } = req.params;

    const problem = await Problem.findById(problemId);
    if (!problem) {
        res.status(200).json({ error: 'Problem not found' });
        return;
    }

    const timestamp = Math.round(new Date().getTime() / 1000);
    const publicId = `leetcode-solutions/${problemId}/${timestamp}`;

    const uploadParams = {
        timestamp: timestamp,
        public_id: publicId,
    };

    const signature = cloudinary.utils.api_sign_request(uploadParams, process.env.CLOUDINARY_API_SECRET);

    res.status(200).json({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        signature,
        timestamp,
        public_id: publicId,
        upload_url: `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/video/upload`
    })

}
catch(err){
    console.error('Error: '+err);
    res.status(200).json({ error: 'Failed to generate upload credentials' });
}

}

const saveVideoMetadata = async (req,res)=>{
try{
    const { problemId,publicId,secureUrl,duration } = req.body;
    const userId = req.result._id;

    const cloudinaryResource = await cloudinary.api.resource(publicId, { resource_type: 'video' });
    if(!cloudinaryResource){
        res.status(200).json({ error: 'Video not found on Cloudinary' });
        return;
    }

    const existingVideo = await SolutionVideo.findOne({
        problemId,
        userId,
        publicId
    });
    if(existingVideo) {
        res.status(200).json({ error: 'Video already exists' });
        return;
    }

    const thumbnailUrl = cloudinary.url(`${cloudinaryResource.public_id}.jpg`, { resource_type: "video" });

    const video = await SolutionVideo.create({
        problemId,
        userId,
        publicId,
        secureUrl,
        thumbnailUrl,
        duration: cloudinaryResource.duration || duration,
    });

    res.status(201).json({
        message: 'Video solution saved successfully',
        videoSolution: {
            id: video._id,
            thumbnailUrl: video.thumbnailUrl,
            duration: video.duration,
            uploadedAt: video.createdAt
        }
    })

}
catch(err){
    console.error('Error: '+err);
    res.status(200).json({ error: 'Failed to save video metadata' });
}

}

const deleteVideo = async (req,res)=>{
try{
    const { problemId } = req.params;

    const video = await SolutionVideo.findOneAndDelete({ problemId });
    if(!video){
        res.status(404).json({ error: 'Video not found' });
        return;
    }

    await cloudinary.uploader.destroy(video.publicId, { resource_type: 'video' , invalidate: true });

    res.status(201).json({ message: 'Video deleted successfully' });
    
}
catch(err){
    console.error('Error: '+err);
    res.status(500).json({ error: 'Failed to delete video' });
}

}

module.exports = {generateUploadSignature,saveVideoMetadata,deleteVideo};