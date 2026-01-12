const db = require("./config/database");

db.run("ALTER TABLE characters ADD COLUMN element_id INTEGER", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("✔ element_id column added");
  }
});
