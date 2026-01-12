const db = require("../config/database");

/* =========================
   CREATE CHARACTER
========================= */
exports.createCharacter = (req, res) => {
  const { name, element, weapon, rarity, region, image } = req.body;

  db.run(
    `INSERT INTO characters 
     (name, element, weapon, rarity, region, image)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, element, weapon, rarity, region, image],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
      }
      res.json({ message: "Character created", id: this.lastID });
    }
  );
};

/* =========================
   UPDATE CHARACTER
========================= */
exports.updateCharacter = (req, res) => {
  const { id } = req.params;
  const { name, element, weapon, rarity, region, image } = req.body;

  db.run(
    `UPDATE characters SET
      name = ?,
      element = ?,
      weapon = ?,
      rarity = ?,
      region = ?,
      image = ?
     WHERE id = ?`,
    [name, element, weapon, rarity, region, image, id],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
      }
      res.json({ message: "Character updated" });
    }
  );
};

/* =========================
   DELETE CHARACTER
========================= */
exports.deleteCharacter = (req, res) => {
  const { id } = req.params;

  db.run(
    "DELETE FROM characters WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
      }
      res.json({ message: "Character deleted" });
    }
  );
};
