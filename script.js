const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
  });

  mobileNav.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName === "A") {
      mobileNav.classList.remove("open");
    }
  });
}

