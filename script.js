
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.getElementById("header");
const year = document.getElementById("year");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("open");

        const isOpen = navbar.classList.contains("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

if (header) {

    window.addEventListener("scroll", function () {

        header.classList.toggle("scrolled", window.scrollY > 50);

    });

}

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});

if (year) {

    year.textContent = new Date().getFullYear();

}

window.addEventListener("resize", function () {

    if (window.innerWidth > 850 && navbar && menuToggle) {

        navbar.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    }

});
