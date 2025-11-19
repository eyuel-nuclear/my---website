// Sticky Navbar
window.addEventListener("scroll", () => {
  document.querySelector(".navbar").classList.toggle("sticky", window.scrollY > 20);
});

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

