const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", async (req, res) => {
    console.log("CONTACT API CALLED");

    const { name, email, message } = req.body || {};
    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedEmail = typeof email === "string" ? email.trim() : "";
    const trimmedMessage = typeof message === "string" ? message.trim() : "";

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields"
        });
    }

    try {
        const sql = `
            INSERT INTO contacts (name, email, message)
            VALUES (?, ?, ?)
        `;

        await db.execute(sql, [trimmedName, trimmedEmail, trimmedMessage]);

        return res.status(200).json({
            success: true,
            message: "Contact form submitted and saved successfully!"
        });
    } catch (err) {
        console.error("CONTACT DATABASE ERROR:", err.code, err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to save contact"
        });
    }
});

module.exports = router;
