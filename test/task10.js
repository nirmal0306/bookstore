const axios = require("axios");

function getBooks(callback) {
  axios.get("http://localhost:5000/books")
    .then(response => callback(null, response.data))
    .catch(err => callback(err, null));
}

getBooks((err, data) => {
  if (err) console.error(err);
  else console.log("Task 10 - All Books:", data);
});
