import express from "express";
import pool from "./db.js";

const app = express();
const port = 3000;

app.get("/Usuarios", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM Usuarios");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});