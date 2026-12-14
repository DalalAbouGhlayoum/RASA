document.addEventListener("DOMContentLoaded", function () {

    const reservationForm = document.getElementById("reservationForm");
    const dateInput = document.getElementById("date");
    const formMessage = document.getElementById("formMessage");
    const yearElement = document.getElementById("year");


    // AUTOMATIC FOOTER YEAR

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // PREVENT PAST RESERVATION DATES

    if (dateInput) {

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        const localToday = `${year}-${month}-${day}`;

        dateInput.min = localToday;
    }


    // RESERVATION FORM

    if (reservationForm) {

        reservationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const email = document.getElementById("email").value.trim();
            const date = document.getElementById("date").value;
            const time = document.getElementById("time").value;
            const guests = document.getElementById("guests").value;
            const occasion = document.getElementById("occasion").value;
            const requests = document.getElementById("requests").value.trim();


            // CHECK REQUIRED INFORMATION

            if (
                !fullName ||
                !phone ||
                !email ||
                !date ||
                !time ||
                !guests
            ) {

                showMessage(
                    "Please complete all required fields.",
                    "error"
                );

                return;
            }


            // CHECK RESERVATION DATE

            const selectedDate = new Date(date + "T00:00:00");
            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {

                showMessage(
                    "Please select today or a future date.",
                    "error"
                );

                return;
            }


            // CREATE RESERVATION OBJECT

            const reservation = {

                id: Date.now(),

                fullName: fullName,
                phone: phone,
                email: email,

                date: date,
                time: time,

                guests: guests,
                occasion: occasion,

                requests: requests,

                submittedAt: new Date().toISOString()

            };


            // SAVE RESERVATION IN LOCAL STORAGE

            try {

                let reservations = JSON.parse(
                    localStorage.getItem("rasaReservations")
                );

                if (!Array.isArray(reservations)) {
                    reservations = [];
                }

                reservations.push(reservation);

                localStorage.setItem(
                    "rasaReservations",
                    JSON.stringify(reservations)
                );


                // SUCCESS MESSAGE

                showMessage(
                    "Thank you, " + fullName +
                    "! Your reservation request has been saved. " +
                    "Please wait for confirmation from RASA.",
                    "success"
                );

                reservationForm.reset();

            } catch (error) {

                showMessage(
                    "We could not save your request. Please try again.",
                    "error"
                );

            }

        });

    }


    // DISPLAY FORM MESSAGES

    function showMessage(message, type) {

        if (!formMessage) return;

        formMessage.textContent = message;

        formMessage.className = "form-message " + type;

        formMessage.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    }

});