const db = require("./config/database");

db.run(`
  UPDATE characters
  SET element_id = (
    SELECT id FROM elements
    WHERE LOWER(elements.name) = LOWER(characters.element)
  )
`);

console.log("✔ Characters updated with element_id");
