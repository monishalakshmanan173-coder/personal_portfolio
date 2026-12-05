const express = require("express");
const cors = require("cors");
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

const db = require("./config/db");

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

app.get("/api/health", async (req, res) => {
    const meta = db.getDbMetadata();

    if (!meta.configured) {
        return res.status(500).json({
            ok: false,
            database: "misconfigured",
            code: meta.code,
            missing: meta.missing
        });
    }

    try {
        await db.execute("SELECT 1");

        const [rows] = await db.execute(
            "SELECT TABLE_NAME AS tableName FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN ('contacts', 'skills', 'projects')"
        );
        const found = new Set(rows.map((r) => String(r.tableName).toLowerCase()));

        return res.status(200).json({
            ok: true,
            database: "connected",
            port: meta.port,
            ssl: meta.sslEnabled,
            tables: {
                contacts: found.has("contacts"),
                skills: found.has("skills"),
                projects: found.has("projects")
            }
        });
    } catch (err) {
        console.error("HEALTH CHECK DATABASE ERROR:", err.code, err.message);

        return res.status(500).json({
            ok: false,
            database: "error",
            code: err.code || "DB_ERROR",
            errno: err.errno ?? null,
            port: meta.port,
            ssl: meta.sslEnabled
        });
    }
});

app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running Successfully!");
});

app.post("/test", (req, res) => {
    res.send("Test successful");
});

if (require.main === module) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

module.exports = app;
