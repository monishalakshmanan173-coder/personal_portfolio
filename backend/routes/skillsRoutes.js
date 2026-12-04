const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get All Skills
router.get("/", (req, res) => {
    const sql = "SELECT * FROM skills";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Skills API Error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch skills"
            });
        }

        res.status(200).json({
            success: true,
            skills: results
        });
    });
});

module.exports = router;