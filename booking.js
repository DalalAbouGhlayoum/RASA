
/* =========================================
   RASA BOOKING PAGE JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {

    const isOpen = navbar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* CLOSE MENU WHEN A LINK IS CLICKED */

document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* CLOSE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    if (
        !navbar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navbar.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const header = document.getElementById("header");

function updateHeader() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* =========================================
   AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   RESERVATION DATE VALIDATION
========================================= */

const dateInput = document.getElementById("date");

function getLocalDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

/* Prevent selecting dates in the past */

dateInput.min = getLocalDate();


/* =========================================
   RESERVATION FORM
========================================= */

const bookingForm = document.getElementById("bookingForm");

const bookingMessage = document.getElementById("bookingMessage");


bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    bookingMessage.className = "";
    bookingMessage.textContent = "";


    /* CHECK DATE */

    if (dateInput.value < getLocalDate()) {

        bookingMessage.textContent =
            "Please select today or a future date.";

        bookingMessage.classList.add("error");

        dateInput.focus();

        return;

    }


    /* CHECK FORM */

    if (!bookingForm.checkValidity()) {

        bookingForm.reportValidity();

        return;

    }


    /* DISPLAY MESSAGE */

    bookingMessage.textContent =
        "Your reservation details are complete! This is a demonstration form, so your request has not been sent to RASA. Please contact the restaurant to confirm your reservation.";

    bookingMessage.classList.add("success");

});
