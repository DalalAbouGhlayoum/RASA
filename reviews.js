
document.addEventListener("DOMContentLoaded", function () {

    // GET HTML ELEMENTS

    const filter = document.getElementById("reviewFilter");

    const cards = document.querySelectorAll(".review-card");

    const emptyMessage = document.getElementById("noReviews");

    const form = document.getElementById("reviewForm");

    const success = document.getElementById("formSuccess");


    // REVIEW FILTER

    if (filter) {

        filter.addEventListener("change", function () {

            const selectedRating = filter.value;

            let visibleCount = 0;

            cards.forEach(function (card) {

                const rating = card.dataset.rating;

                if (
                    selectedRating === "all" ||
                    rating === selectedRating
                ) {

                    card.hidden = false;

                    visibleCount++;

                } else {

                    card.hidden = true;

                }

            });


            // CHECK IF THERE ARE VISIBLE REVIEWS

            if (visibleCount === 0) {

                emptyMessage.hidden = false;

            } else {

                emptyMessage.hidden = true;

            }

        });

    }


    // REVIEW FORM SUBMISSION

    if (form) {

        form.addEventListener("submit", function (event) {

            // PREVENT PAGE RELOAD

            event.preventDefault();


            // CHECK REQUIRED FIELDS

            if (!form.reportValidity()) {

                return;

            }


            // DISPLAY SUCCESS MESSAGE

            success.hidden = false;


            // RESET FORM

            form.reset();


            // SCROLL TO SUCCESS MESSAGE

            success.scrollIntoView({

                behavior: "smooth",

                block: "nearest"

            });

        });

    }

});
