const express = require("express");
const bodyParser = require("body-parser");
const books = require("./booksdb");
const { registerUser, loginUser } = require("./auth");

const app = express();
app.use(bodyParser.json());

// Task 1: Get all books
app.get("/books", (req, res) => res.json(books));

// Task 2: Get book by ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  res.json(books[req.params.isbn] || { error: "Book not found" });
});

// Task 3: Get books by Author
app.get("/books/author/:author", (req, res) => {
  let filtered = Object.values(books).filter(b => b.author === req.params.author);
  res.json(filtered);
});

// Task 4: Get books by Title
app.get("/books/title/:title", (req, res) => {
  let filtered = Object.values(books).filter(b => b.title === req.params.title);
  res.json(filtered);
});

// Task 5: Get book Review
app.get("/books/review/:isbn", (req, res) => {
  res.json(books[req.params.isbn]?.reviews || { error: "No reviews" });
});

// Task 6: Register user
app.post("/register", (req, res) => {
  let { username, password } = req.body;
  res.json(registerUser(username, password));
});

// Task 7: Login
app.post("/login", (req, res) => {
  let { username, password } = req.body;
  res.json(loginUser(username, password));
});

// Task 8: Add/Modify review
app.post("/books/review/:isbn", (req, res) => {
  let { username, review } = req.body;
  let book = books[req.params.isbn];
  if (book) {
    book.reviews[username] = review;
    return res.json({ success: true, message: "Review added", reviews: book.reviews });
  }
  res.json({ success: false, message: "Book not found" });
});

// Task 9: Delete review
app.delete("/books/review/:isbn", (req, res) => {
  let { username } = req.body;
  let book = books[req.params.isbn];
  if (book && book.reviews[username]) {
    delete book.reviews[username];
    return res.json({ success: true, message: "Review deleted" });
  }
  res.json({ success: false, message: "Review not found" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
