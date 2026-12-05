const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", async (req, res) => {
    try {
        const [results] = await db.execute("SELECT * FROM skills");

        return res.status(200).json({
            success: true,
            skills: results
        });
    } catch (err) {
        console.error("SKILLS DATABASE ERROR:", err.code, err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch skills"
        });
    }
});

module.exports = router;
