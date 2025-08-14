export function setupThemeToggle() {
  const page = document.querySelector("body");
  const themeToggle = document.getElementById("theme-toggle");

  themeToggle.addEventListener("change", () => {
    page.classList.toggle("dark");
  });
}
