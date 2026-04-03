const mongoose = require('mongoose');

// Connect
mongoose.connect('mongodb://127.0.0.1:27017/booksdb');

// Schema (same as server.js)
const BookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: String,
  rating: Number,
  coverImage: String,
  isbn: String,
  summary: String
});
const Book = mongoose.model('Book', BookSchema);

// Your sample data
const sampleBooks = [
  {
    title: 'The Midnight Library',
    author: 'Matt Haig',
    genre: 'Fiction',
    rating: 4.2,
    coverImage: 'images/midnight-library.jpg',
    isbn: '978-0525559474',
    summary: 'A woman explores alternate lives.'
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    rating: 4.8,
    coverImage: 'images/atomic-habits.jpg',
    isbn: '978-0735211292',
    summary: 'Build good habits systematically.'
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Sci-Fi',
    rating: 4.5,
    coverImage: 'images/dune.jpg',
    isbn: '978-0441013593',
    summary: 'Epic desert planet saga.'
  }
];

// Insert and exit
Book.insertMany(sampleBooks)
  .then(() => {
    console.log('Sample books seeded!');
    mongoose.connection.close();
  })
  .catch(err => console.error('Seeding error:', err));