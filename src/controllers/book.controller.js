const Book = require("../models/book.model");

// GET ALL BOOKS (Public)
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    const formatted = books.map(book => ({
      id: book.id,
      title: book.title,
      author: book.author,
      genre: book.genre,
      price: book.price,
      inStock: book.inStock
    }));

    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// GET BOOK BY ID (Public)
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findOne({ id: Number(req.params.id) });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({
      id: book.id,
      title: book.title,
      author: book.author,
      genre: book.genre,
      price: book.price,
      inStock: book.inStock
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};


// CREATE BOOK (Protected)
exports.createBook = async (req, res) => {
  try {
    const { title, author, genre, price, inStock } = req.body;

    const book = await Book.create({
      title,
      author,
      genre,
      price,
      inStock
    });

    res.status(201).json({
      id: book.id,
      title: book.title,
      author: book.author,
      genre: book.genre,
      price: book.price,
      inStock: book.inStock
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};



// UPDATE BOOK (Protected)
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findOneAndUpdate(
      { id: Number(req.params.id) },
      req.body,
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({
      id: book.id,
      title: book.title,
      author: book.author,
      genre: book.genre,
      price: book.price,
      inStock: book.inStock
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};


// DELETE BOOK (Protected)
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({ id: Number(req.params.id) });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};

