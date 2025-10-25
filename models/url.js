const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        required: true,   // ✅ corrected
        unique: true,
    },
    redirectURL: {
        type: String,
        required: true,   // ✅ corrected
    },
    visitHistory: [
        {
            timestamp: {
                type: Number,
            },
        },
    ],
});

const URL = mongoose.model('url', urlSchema); // ✅ corrected
module.exports = URL;
