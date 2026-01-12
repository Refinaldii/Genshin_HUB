const API = "http://localhost:3000/api/admin";
const token = localStorage.getItem("token");

function load() {
  fetch("http://localhost:3000/api/characters")
    .then(res => res.json())
    .then(data => {
      adminList.innerHTML = "";
      data.forEach(c => {
        adminList.innerHTML += `
          <div class="card-item">
            <h3>${c.name}</h3>
            <p>${c.weapon}</p>
            <button class="logout" onclick="del(${c.id})">Delete</button>
          </div>
        `;
      });
    });
}

function create() {
  fetch(`${API}/characters`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({
      name: name.value,
      rarity: rarity.value,
      weapon: weapon.value,
      element_id: element_id.value
    })
  }).then(() => load());
}

function del(id) {
  const ok = confirm("Yakin mau hapus character ini?");

  if (!ok) return;

  fetch(`${API}/characters/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token
    }
  })
  .then(res => res.json())
  .then(data => {
    showToast("Character berhasil dihapus!");
    load();
  });
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.style.display = "block";
  setTimeout(() => t.style.display = "none", 2500);
}

function loadHealth() {
  const start = performance.now();

  document.getElementById("health-status").innerHTML = "Checking...";

  fetch("http://localhost:3000/api/health")
    .then(res => res.json())
    .then(data => {
      const end = performance.now();

      document.getElementById("health-status").innerHTML =
        `<span class="health-online">● ONLINE</span>`;

      document.getElementById("health-db").innerText = data.database;
      document.getElementById("health-time").innerText =
        `${Math.round(end - start)} ms`;
      document.getElementById("health-ts").innerText =
        new Date(data.timestamp).toLocaleString();
    })
    .catch(() => {
      document.getElementById("health-status").innerHTML =
        `<span class="health-offline">● OFFLINE</span>`;
    });
}


loadHealth();






load();
