const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  publicationYear: Number,
  genre: String,
  isbn: { type: String, unique: true },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isRented: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Book', bookSchema);
