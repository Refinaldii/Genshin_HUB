const db = require("./config/database");
// Hapus baris ini: const api = require("./services/genshinApiService");
const genshindb = require('genshin-db'); // Import library lokal

(async () => {
  // Kita tidak perlu lagi memanggil API eksternal secara async
  // const characters = await api.fetchCharacters(); 

  // Ambil semua nama karakter yang tersedia di database lokal genshin-db
  const characterNames = genshindb.characters('names', { matchCategories: true });

  for (const name of characterNames) {
    // Ambil detail karakter langsung dari database lokal
    const detail = genshindb.characters(name);

    if (detail) { // Pastikan data ditemukan sebelum memasukkan ke DB Anda
      // Sesuaikan URL gambar menggunakan properti dari genshin-db
      const imageUrl = `genshin.jmp.blue{name.toLowerCase()}/icon`;
      
      db.run(
        `INSERT INTO characters 
        (name, element, weapon, rarity, region, image)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
          detail.name,
          detail.vision,
          detail.weapon,
          detail.rarity,
          detail.nation,
          imageUrl // Gunakan URL yang sudah terbukti stabil
        ]
      );
    }
  }

  console.log("✔ Genshin characters seeded successfully using genshin-db");
})();

