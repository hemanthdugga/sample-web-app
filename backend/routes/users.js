const express = require("express");
const router = express.Router();
const db = require("../db");

/**
 * ✅ GET all users
 */
router.get("/", (req, res) => {
  db.all(
    "SELECT id, name, email, company FROM users ORDER BY id DESC",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
});

/**
 * ✅ POST add user
 */
router.post("/", (req, res) => {
  const { name, email, company } = req.body;

  // 🔐 VALIDATION
  if (!name || !email || !company) {
    return res.status(400).json({
      error: "Name, Email and Company are required"
    });
  }

  db.run(
    `INSERT INTO users (name, email, company) VALUES (?, ?, ?)`,
    [name.trim(), email.trim(), company.trim()],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: "User saved",
        id: this.lastID
      });
    }
  );
});

/**
 * 🧹 DELETE all users (Clear All)
 */
router.delete("/", (req, res) => {
  db.run("DELETE FROM users", [], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "All users cleared",
      deletedRows: this.changes
    });
  });
});

module.exports = router;

