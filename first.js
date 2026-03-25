function changeTheme() {
  const btn = document.getElementById("btn");
  const isDark = document.body.classList.toggle("dark-mode");

  if (isDark) {
    localStorage.setItem("darkMode", "enabled");
    btn.textContent = "☀️ Light";
  } else {
    localStorage.setItem("darkMode", "disabled");
    btn.textContent = "🌙 Dark";
  }
}

window.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("btn");
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    btn.textContent = "☀️ Light";
  }
});