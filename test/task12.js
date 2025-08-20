const axios = require("axios");

async function getByAuthor() {
  try {
    let res = await axios.get("http://localhost:5000/books/author/John Doe");
    console.log("Task 12 - Books by Author:", res.data);
  } catch (err) {
    console.error(err);
  }
}

getByAuthor();
