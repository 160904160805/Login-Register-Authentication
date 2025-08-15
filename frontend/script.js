const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const toggleText = document.getElementById("toggleText");
const message = document.getElementById("message");

// Initial state
registerForm.classList.add("active");

function toggleForm() {
  registerForm.classList.toggle("active");
  loginForm.classList.toggle("active");

  toggleText.innerText = registerForm.classList.contains("active")
    ? "Login"
    : "Register";
  message.innerText = ""; // Clear message
}

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("registerUsername").value;
  const password = document.getElementById("registerPassword").value;

  const res = await fetch("http://localhost:8080/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const text = await res.text();
  message.innerText = text;
  message.style.color = res.ok ? "green" : "red";
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const text = await res.text();
  message.innerText = text;
  message.style.color = res.ok ? "green" : "red";
});
