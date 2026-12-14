
document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("open");

            // Close all FAQ items
            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("open");

                otherItem
                    .querySelector(".faq-question")
                    .setAttribute("aria-expanded", "false");

            });

            // Open selected item
            if (!isOpen) {

                item.classList.add("open");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });

});
