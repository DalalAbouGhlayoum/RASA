document.addEventListener("DOMContentLoaded", function () {

    const menuFilters = document.querySelectorAll(".menu-filter");
    const menuCards = document.querySelectorAll(".menu-card");
    const menuImages = document.querySelectorAll(".menu-card-image img");

    // MENU FILTERING

    menuFilters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            const selectedCategory = filter.dataset.filter;

            menuFilters.forEach(function (button) {
                button.classList.remove("active");
                button.setAttribute("aria-pressed", "false");
            });

            filter.classList.add("active");
            filter.setAttribute("aria-pressed", "true");

            menuCards.forEach(function (card) {

                const categories = card.dataset.category.split(" ");

                const shouldShow =
                    selectedCategory === "all" ||
                    categories.includes(selectedCategory);

                card.hidden = !shouldShow;

            });

        });

    });


    // IMAGE FALLBACKS

    menuImages.forEach(function (img) {

        const card = img.closest(".menu-card");
        const categories = card.dataset.category.split(" ");

        let fallbackImage = "sigdish.png";

        if (categories.includes("seafood")) {
            fallbackImage = "sri-lankan-crab-curry.jpg";
        }

        else if (categories.includes("dessert")) {
            fallbackImage = "wattalappam.jpg";
        }

        else if (categories.includes("drinks")) {
            fallbackImage = "special.png";
        }

        else if (categories.includes("traditional")) {
            fallbackImage = "kottu.png";
        }

        else if (categories.includes("rice")) {
            fallbackImage = "sri-lankan-rice-curry.jpg";
        }

        img.addEventListener("error", function () {

            if (img.dataset.fallbackUsed === "true") {
                return;
            }

            img.dataset.fallbackUsed = "true";
            img.src = fallbackImage;

        });

    });


    // FOOTER YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
