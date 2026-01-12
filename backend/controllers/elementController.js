const db = require("../config/database");

exports.getAllElements = (req, res) => {
  db.all("SELECT * FROM elements", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.getCharactersByElement = (req, res) => {
  db.all(
    `SELECT * FROM characters
     WHERE element_id = (SELECT id FROM elements WHERE name = ?)`,
    [req.params.name],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};
