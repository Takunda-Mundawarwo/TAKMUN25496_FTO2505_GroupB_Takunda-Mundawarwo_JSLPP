const hideSidebarBtn = document.getElementById("btn-hide-sidebar");
const showSidebarBtn = document.getElementById("btn-show-sidebar");

export function setupSidebarHandler() {
  hideSidebarBtn.addEventListener("click", (e) => {
    document.querySelector("nav").classList.add("hidden");
    showSidebarBtn.classList.remove("hidden");
    document.querySelector("body").style.gridTemplateColumns = "1fr";
  });

  showSidebarBtn.addEventListener("click", (e) => {
    document.querySelector("nav").classList.remove("hidden");
    showSidebarBtn.classList.add("hidden");
    document.querySelector("body").style.gridTemplateColumns = "300px 1fr";
  });
}
