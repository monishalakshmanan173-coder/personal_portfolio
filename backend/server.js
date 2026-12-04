const express = require("express");
const cors = require("cors");
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

// Database Connection
require("./config/db");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log("INCOMING REQUEST:", req.method, req.url);
    next();
});

// Contact Route
const contactRoutes = require("./routes/contactRoutes");
const skillsRoutes = require("./routes/skillsRoutes");
const projectsRoutes = require("./routes/projectsRoutes");

console.log("Contact route loaded successfully!");
console.log("Skills route loaded successfully!");
console.log("Projects route loaded successfully!");

app.use("/api/contact", contactRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/projects", projectsRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running Successfully!");
});

app.post("/test", (req, res) => {
    console.log("TEST MESSAGE RECEIVED!");
    res.send("Test successful");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});