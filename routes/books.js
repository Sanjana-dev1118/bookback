const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Book = require("../models/Book");

// UPDATE a book by _id or bookId
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    let book;

    // Try find by MongoDB _id
    if (mongoose.Types.ObjectId.isValid(id)) {
      book = await Book.findByIdAndUpdate(id, updates, { new: true });
    }

    // If not found, try find by bookId
    if (!book) {
      book = await Book.findOneAndUpdate({ bookId: id }, updates, { new: true });
    }

    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// GET all books

router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// DELETE a book by _id or bookId
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let book;

    // Try delete by MongoDB _id
    if (mongoose.Types.ObjectId.isValid(id)) {
      book = await Book.findByIdAndDelete(id);
    }

    // If not found, try delete by bookId
    if (!book) {
      book = await Book.findOneAndDelete({ bookId: id });
    }

    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json({ message: "Book deleted successfully", book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET single book by _id or bookId
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let book;

    if (mongoose.Types.ObjectId.isValid(id)) {
      book = await Book.findById(id);
    }

    if (!book) {
      book = await Book.findOne({ bookId: id });
    }

    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
