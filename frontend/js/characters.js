fetch("http://localhost:3000/api/characters")
  .then(res => res.json())
  .then(data => {
    list.innerHTML = "";
    data.forEach(c => {
      list.innerHTML += `
        <div class="card-item">
          <h3>${c.name}</h3>
          <p>⭐ ${c.rarity}</p>
          <p>Weapon: ${c.weapon}</p>
        </div>
      `;
    });
  });
