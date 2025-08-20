let users = [];

const registerUser = (username, password) => {
  if (users.find(u => u.username === username)) {
    return { success: false, message: "User already exists" };
  }
  users.push({ username, password });
  return { success: true, message: "User registered successfully" };
};

const loginUser = (username, password) => {
  let user = users.find(u => u.username === username && u.password === password);
  if (user) {
    return { success: true, message: "Login successful" };
  }
  return { success: false, message: "Invalid credentials" };
};

module.exports = { registerUser, loginUser, users };
