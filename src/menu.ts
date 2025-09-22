window.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon") as HTMLImageElement;
  const navList = document.getElementById("nav-list") as HTMLUListElement;
  const header = document.querySelector(".header") as HTMLElement;
  const navLinks = document.querySelectorAll(".nav-list a");

  if (menuIcon && navList && header) {
    let menuOpen = false;

    const toggleMenu = () => {
      menuOpen = !menuOpen;
      navList.classList.toggle("show", menuOpen);
      header.classList.toggle("expanded", menuOpen);
      menuIcon.style.display = menuOpen ? "none" : "block";
    };

    menuIcon.addEventListener("click", toggleMenu);

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuOpen = false;
        navList.classList.remove("show");
        header.classList.remove("expanded");
        menuIcon.style.display = "block";
      });
    });
  }
});
