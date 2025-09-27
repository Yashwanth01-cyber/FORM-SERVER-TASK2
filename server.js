const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Temporary storage (JSON file)
const DATA_FILE = "data.json";

// Handle form submission
app.post("/submit", (req, res) => {
  const { name, email, password } = req.body;

  // Server-side validation
  if (!name || !email || !password) {
    return res.status(400).send("❌ All fields are required.");
  }
  if (password.length < 6) {
    return res.status(400).send("❌ Password must be at least 6 characters.");
  }

  // Store data in JSON file
  let users = [];
  if (fs.existsSync(DATA_FILE)) {
    users = JSON.parse(fs.readFileSync(DATA_FILE));
  }
  users.push({ name, email, password });
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));

  res.send("✅ Form submitted successfully and data stored!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
