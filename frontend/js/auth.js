const API = "http://localhost:3000/api";

function register() {
  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    msg.innerText = data.message || "Register success";
  })
  .catch(() => msg.innerText = "Register error");
}

function login() {
  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);

  if (data.role === "admin") {
    location.href = "admin.html";
  } else {
    location.href = "dashboard.html";
  }
  })
  .catch(() => msg.innerText = "Login error");
}
