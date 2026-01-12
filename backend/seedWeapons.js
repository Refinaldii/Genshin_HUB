const db = require("./config/database");
const api = require("./services/genshinApiService");

function run(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

(async () => {
  const weapons = await api.fetchWeapons();
  console.log(`Total weapons: ${weapons.length}`);

  let count = 0;

  for (const name of weapons) {
    count++;
    console.log(`[${count}/${weapons.length}] Seeding ${name}`);

    const detail = await api.fetchWeaponDetail(name);

    await run(
      `INSERT INTO weapons (name, type, rarity, base_atk, image)
       VALUES (?, ?, ?, ?, ?)`,
      [
        detail.name,
        detail.type,
        detail.rarity,
        detail.baseAttack,
        `https://genshin.jmp.blue/weapons/${name}/icon`
      ]
    );

    await new Promise(r => setTimeout(r, 300));
  }

  console.log("✔ Weapons seeded");
  process.exit();
})();
