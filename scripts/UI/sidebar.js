//  Sets up Show/Hide sidebar buttons & Calls setupMobileMenuHandler to set up mobile menu opening and closing
export function setupSidebarHandler() {
  const hideSidebarBtn = document.getElementById("btn-hide-sidebar");
  const showSidebarBtn = document.getElementById("btn-show-sidebar");
  const mediaQueryMedium = window.matchMedia("(max-width: 768px)");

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

  setupMobileMenuHandler({ matches: mediaQueryMedium.matches });
  mediaQueryMedium.addEventListener("change", setupMobileMenuHandler);
}

function setupMobileMenuHandler(event) {
  const btnToggleMobileMenu = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("nav-links");
  const overlay = document.getElementById("nav-overlay");
  const hideSidebarBtn = document.getElementById("btn-hide-sidebar");
  const closeBtn = document.getElementById("close-btn-nav");

  if (event.matches) {
    btnToggleMobileMenu.addEventListener("click", () => {
      hideSidebarBtn.classList.add("hidden");
      overlay.classList.remove("hidden");
      closeBtn.classList.remove("hidden");
      mobileMenu.classList.remove("nav__nav-links--mobile-hidden");
      mobileMenu.classList.add("mobile-menu");
    });

    closeBtn.addEventListener("click", () => {
      hideSidebarBtn.classList.remove("hidden");
      overlay.classList.add("hidden");
      closeBtn.classList.add("hidden");
      mobileMenu.classList.add("nav__nav-links--mobile-hidden");
      mobileMenu.classList.remove("mobile-menu");
    });

    overlay.addEventListener("click", () => {
      hideSidebarBtn.classList.remove("hidden");
      overlay.classList.add("hidden");
      closeBtn.classList.add("hidden");
      mobileMenu.classList.add("nav__nav-links--mobile-hidden");
      mobileMenu.classList.remove("mobile-menu");
    });
  } else {
    hideSidebarBtn.classList.remove("hidden");
    overlay.classList.add("hidden");
    closeBtn.classList.add("hidden");
    mobileMenu.classList.add("nav__nav-links--mobile-hidden");
    mobileMenu.classList.remove("mobile-menu");
  }
}
