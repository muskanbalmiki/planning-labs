const mongoose = require('mongoose');

const MediaSchema = new mongoose.Schema({
  name: { type: String, required: true },      // original file name
  filename: { type: String, required: true },  // name saved on disk
  url: { type: String, required: true },       // e.g. /uploads/1700000000-banner.jpg
  kind: { type: String, enum: ['image', 'video'], required: true },
  size: { type: Number, default: 0 },
  mimetype: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Media', MediaSchema);
