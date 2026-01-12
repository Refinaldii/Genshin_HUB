console.log("dashboard.js loaded");

document.addEventListener("DOMContentLoaded", () => {

  // Ambil token & role
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // 🔐 PROTECT PAGE
  if (!token || role !== "user") {
    alert("User only!");
    location.href = "index.html";
    return;
  }

  // 🔑 LOAD API KEY
  const apiKey = localStorage.getItem("apikey") || token; // fallback ke token jika apikey belum ada
  const apiInput = document.getElementById("apikey");
  if (apiInput) apiInput.value = apiKey;

  // Load health & characters
  loadHealth();
  loadCharacters();
});

// ================= HEALTH =================
function loadHealth() {
  const start = performance.now();
  const healthBox = document.getElementById("healthBox");

  if (!healthBox) return;
  healthBox.innerHTML = "<p>Checking...</p>";

  fetch("http://localhost:3000/api/health")
    .then(res => res.json())
    .then(data => {
      const end = performance.now();

      // Update healthBox dengan semua info
      healthBox.innerHTML = `
        <p>Status: <b class="text-green-400">ONLINE</b></p>
        <p>Response Time: ${Math.round(end - start)} ms</p>
        <p>Timestamp: ${new Date(data.timestamp || Date.now()).toLocaleString()}</p>
        <p>Database: ${data.database || 'connected'}</p>
        <p>Endpoint: <code>/api/health</code></p>
      `;
    })
    .catch(() => {
      healthBox.innerHTML = `
        <p>Status: <b class="text-red-400">OFFLINE</b></p>
        <p>Response Time: -</p>
        <p>Timestamp: -</p>
        <p>Database: -</p>
        <p>Endpoint: <code>/api/health</code></p>
      `;
    });
}

// ================= COPY API KEY =================
function copyKey() {
  const input = document.getElementById("apikey");
  if (!input) return;

  navigator.clipboard.writeText(input.value);
  alert("API Key copied!");
}

// ================= CHARACTERS =================
function loadCharacters() {
  fetch("http://localhost:3000/api/characters")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("charList");
      if (!list) return;

      list.innerHTML = "";

      if (!data || data.length === 0) {
        list.innerHTML =
          "<p class='text-gray-400'>No characters found</p>";
        return;
      }

      data.forEach(c => {
        list.innerHTML += `
          <div class="bg-black/40 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition">

            <img src="${c.image || 'https://i.imgur.com/8Km9tLL.png'}"
              class="w-full h-48 object-cover">

            <div class="p-4 space-y-2">
              <h3 class="text-lg font-bold">${c.name}</h3>
              <p>⭐ Rarity: ${c.rarity}</p>
              <p>⚔ Weapon: ${c.weapon}</p>
              <p>🌈 Element: ${c.element_name || 'Unknown'}</p>
              <p>🌍 Region: ${c.region || '-'}</p>
            </div>
          </div>
        `;
      });
    })
    .catch(err => console.error("CHAR FETCH ERROR:", err));
}
