const mongoose = require('mongoose');

// Rejects malformed ids with 400 before they reach Mongoose, which would otherwise
// throw a CastError and surface as a 500.
const validateObjectId = (...paramNames) => (req, res, next) => {
    for (const name of paramNames) {
        if (!mongoose.isValidObjectId(req.params[name])) {
            return res.status(400).json({ message: `Invalid ${name}` });
        }
    }
    return next();
};

module.exports = validateObjectId;
