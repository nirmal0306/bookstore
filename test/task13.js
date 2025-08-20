const axios = require("axios");

async function getByTitle() {
  try {
    let res = await axios.get("http://localhost:5000/books/title/Node.js Basics");
    console.log("Task 13 - Books by Title:", res.data);
  } catch (err) {
    console.error(err);
  }
}

getByTitle();
