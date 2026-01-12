const db = require("./config/database");

const elements = [
  "Pyro",
  "Hydro",
  "Electro",
  "Cryo",
  "Anemo",
  "Geo",
  "Dendro"
];

function run(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, err => {
      if (err) resolve(); // ignore duplicate
      else resolve();
    });
  });
}

(async () => {
  for (const el of elements) {
    await run(
      "INSERT OR IGNORE INTO elements (name) VALUES (?)",
      [el]
    );
  }

  console.log("✔ Elements seeded");
  process.exit();
})();
