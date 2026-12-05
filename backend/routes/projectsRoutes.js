const express = require("express");
const router = express.Router();
const mysql = require("mysql2/promise");

router.get("/", async (req, res) => {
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

        const [results] = await connection.execute(
            "SELECT * FROM projects"
        );

        res.status(200).json({
            success: true,
            projects: results
        });

    } catch (err) {
        console.error("PROJECTS DATABASE ERROR:", err.code, err.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch projects"
        });

    } finally {
        if (connection) {
            await connection.end().catch(err =>
                console.error("PROJECTS DB CLOSE ERROR:", err.message)
            );
        }
    }
});

module.exports = router;