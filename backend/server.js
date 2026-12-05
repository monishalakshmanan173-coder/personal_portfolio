const express = require("express");
const cors = require("cors");
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log("INCOMING REQUEST:", req.method, req.url);
    next();
});

const contactRoutes = require("./routes/contactRoutes");
const skillsRoutes = require("./routes/skillsRoutes");
const projectsRoutes = require("./routes/projectsRoutes");

app.use("/api/contact", contactRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/projects", projectsRoutes);

app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running Successfully!");
});

app.post("/test", (req, res) => {
    res.send("Test successful");
});

module.exports = app;