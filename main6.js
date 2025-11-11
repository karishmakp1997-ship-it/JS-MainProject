const body = document.body;
const toggleBtn = document.getElementById("toggleBtn");

// Load saved theme from LocalStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  toggleBtn.textContent = "Disable Dark Mode";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  toggleBtn.textContent = isDark ? "Disable Dark Mode" : "Enable Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
