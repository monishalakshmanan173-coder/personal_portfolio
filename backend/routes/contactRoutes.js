const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", (req, res) => {
    console.log("CONTACT API CALLED");
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields"
        });
    }

    const sql = `
        INSERT INTO contacts (name, email, message)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            console.error("Full Database Error:", err.code, err.message);

            return res.status(500).json({
                success: false,
                message: "Failed to save contact"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact form submitted and saved successfully!"
        });
    });
});

module.exports = router;