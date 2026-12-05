const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", async (req, res) => {
    try {
        const [results] = await db.execute("SELECT * FROM projects");

        return res.status(200).json({
            success: true,
            projects: results
        });
    } catch (err) {
        console.error("PROJECTS DATABASE ERROR:", err.code, err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch projects"
        });
    }
});

module.exports = router;
