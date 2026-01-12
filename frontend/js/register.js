function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const msg = document.getElementById("msg");

    if (!username || !password) {
        msg.innerText = "Username dan password wajib diisi!";
        msg.style.color = "red";
        return;
    }

   
    fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            msg.innerText = "Register berhasil!";
            msg.style.color = "green";
        } else {
            msg.innerText = data.message || "Gagal register!";
            msg.style.color = "red";
        }
    })
    .catch(err => {
        console.error(err);
        msg.innerText = "Error: Tidak bisa connect ke server!";
        msg.style.color = "red";
    });
}
