const db = require("../config/database");

exports.getAllWeapons = (req, res) => {
  db.all("SELECT * FROM weapons", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.getWeaponByName = (req, res) => {
  db.get(
    "SELECT * FROM weapons WHERE name = ?",
    [req.params.name],
    (err, row) => {
      if (err) return res.status(500).json(err);
      res.json(row);
    }
  );
};
