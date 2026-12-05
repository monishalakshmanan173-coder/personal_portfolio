const express = require("express");
const router = express.Router();
const mysql = require("mysql2/promise");

router.post("/", async (req, res) => {
    console.log("CONTACT API CALLED");

    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields"
        });
    }

    let connection;

    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: 4000,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            ssl: {
                minVersion: "TLSv1.2"
            },
            connectTimeout: 10000
        });

        const sql = `
            INSERT INTO contacts (name, email, message)
            VALUES (?, ?, ?)
        `;

        await connection.execute(sql, [name, email, message]);

        return res.status(200).json({
            success: true,
            message: "Contact form submitted and saved successfully!"
        });

    } catch (err) {
        console.error("DATABASE ERROR CODE:", err.code);
        console.error("DATABASE ERROR MESSAGE:", err.message);

        return res.status(500).json({
            success: false,
            message: "Failed to save contact"
        });

    } finally {
        if (connection) {
            try {
                await connection.end();
            } catch (closeError) {
                console.error("DB CLOSE ERROR:", closeError.message);
            }
        }
    }
});

module.exports = router;