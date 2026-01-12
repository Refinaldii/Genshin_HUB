const db = require("../config/database");

exports.getAllCharacters = (req, res) => {
  const sql = `
    SELECT 
      id,
      name,
      rarity,
      element,
      weapon,
      region,
      image
    FROM characters
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    res.json(rows);
  });
};


exports.getCharacterByName = (req, res) => {
  db.get(
    "SELECT * FROM characters WHERE name = ?",
    [req.params.name],
    (err, row) => {
      if (err) return res.status(500).json(err);
      res.json(row);
    }
  );
};

exports.create = (req, res) => {
  const { name, element } = req.body;
  db.run(
    "INSERT INTO characters (name, element) VALUES (?, ?)",
    [name, element],
    function (err) {
      if (err) return res.status(400).json(err);
      res.json({ id: this.lastID });
    }
  );
};

exports.update = (req, res) => {
  const { name, element } = req.body;
  db.run(
    "UPDATE characters SET name=?, element=? WHERE id=?",
    [name, element, req.params.id],
    () => res.json({ message: "Updated" })
  );
};

exports.remove = (req, res) => {
  db.run(
    "DELETE FROM characters WHERE id=?",
    [req.params.id],
    () => res.json({ message: "Deleted" })
  );
};
