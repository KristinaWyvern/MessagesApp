const express = require("express");
const router = express.Router();
const db = require("../models/message");

router.post('/', (req, res) => {
  const { name, phone, message} = req.body;
  const sql = 'INSERT INTO messages (name, phone, message) VALUES (?, ?, ?)';
  db.run(sql, [name, phone,message], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, name, phone, message });
  });
});


router.get("/", (req, res) => {
  const query = `SELECT * FROM  messages`;

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ message: err.message });
    }
    res.send(rows);
  });
});


router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM  messages WHERE id = ?`;

  db.run(query, [id], function (err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ message: err.message });
    }
    res.send({ changes: this.changes });
  });
});

module.exports = router;