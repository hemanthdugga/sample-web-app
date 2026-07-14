const API = `${window.location.protocol}//${window.location.hostname}:3000/users`;


const form = document.getElementById("userForm");
const tableBody = document.querySelector("#userTable tbody");

/* =========================
   ADD USER
========================= */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const company = document.getElementById("company").value.trim();

  if (!name || !email || !company) {
    alert("All fields are required");
    return;
  }

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, company })
  });

  if (!res.ok) {
    const err = await res.json();
    alert(err.error || "Failed");
    return;
  }

  form.reset();
  loadUsers();
});
/* =========================
   LOAD USERS
========================= */
async function loadUsers() {
  const res = await fetch(API);
  const users = await res.json();

  tableBody.innerHTML = "";

  users.forEach(u => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.company}</td>
    `;
    tableBody.appendChild(row);
  });
}

/* =========================
   CLEAR USERS
========================= */
async function clearUsers() {
  if (!confirm("Delete all users?")) return;

  await fetch(API, { method: "DELETE" });
  loadUsers();
}

/* =========================
   INITIAL LOAD
========================= */
loadUsers();

