
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       FILTER MENU
    ===================================== */

    const filterButtons = document.querySelectorAll(".order-filter");
    const orderCards = document.querySelectorAll(".order-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const selectedFilter = button.dataset.filter;

            orderCards.forEach(function (card) {

                const categories = card.dataset.category.split(" ");

                if (
                    selectedFilter === "all" ||
                    categories.includes(selectedFilter)
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });


    /* =====================================
       ORDER CART
    ===================================== */

    const cart = {};

    const cartItems = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const cartCount = document.getElementById("cartCount");
    const clearOrder = document.getElementById("clearOrder");
    const orderForm = document.getElementById("orderForm");
    const orderMessage = document.getElementById("orderMessage");


    function updateCart() {

        cartItems.innerHTML = "";

        let totalItems = 0;

        Object.keys(cart).forEach(function (name) {

            const quantity = cart[name];

            totalItems += quantity;

            const item = document.createElement("div");
            item.className = "cart-item";

            const itemName = document.createElement("span");
            itemName.className = "cart-item-name";
            itemName.textContent = name;

            const controls = document.createElement("div");
            controls.className = "cart-item-controls";

            const decrease = document.createElement("button");
            decrease.className = "quantity-btn";
            decrease.type = "button";
            decrease.textContent = "−";
            decrease.setAttribute("aria-label", "Decrease " + name);

            decrease.addEventListener("click", function () {

                cart[name]--;

                if (cart[name] <= 0) {
                    delete cart[name];
                }

                updateCart();

            });


            const quantityText = document.createElement("span");
            quantityText.className = "cart-quantity";
            quantityText.textContent = quantity;


            const increase = document.createElement("button");
            increase.className = "quantity-btn";
            increase.type = "button";
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Increase " + name);

            increase.addEventListener("click", function () {

                cart[name]++;

                updateCart();

            });


            const remove = document.createElement("button");
            remove.className = "remove-item";
            remove.type = "button";
            remove.textContent = "REMOVE";

            remove.addEventListener("click", function () {

                delete cart[name];

                updateCart();

            });


            controls.appendChild(decrease);
            controls.appendChild(quantityText);
            controls.appendChild(increase);
            controls.appendChild(remove);

            item.appendChild(itemName);
            item.appendChild(controls);

            cartItems.appendChild(item);

        });


        cartCount.textContent =
            totalItems + (totalItems === 1 ? " ITEM" : " ITEMS");


        if (totalItems === 0) {

            emptyCart.style.display = "block";
            cartItems.classList.remove("has-items");

        } else {

            emptyCart.style.display = "none";
            cartItems.classList.add("has-items");

        }

    }


    /* =====================================
       ADD DISHES
    ===================================== */

    const addButtons = document.querySelectorAll(".add-order-btn");

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const name = button.dataset.name;

            if (cart[name]) {
                cart[name]++;
            } else {
                cart[name] = 1;
            }

            updateCart();

            const originalText = "ADD TO ORDER";

            button.innerHTML = "ADDED TO ORDER <span>✓</span>";

            setTimeout(function () {

                button.innerHTML = originalText + " <span>+</span>";

            }, 1000);

        });

    });


    /* =====================================
       CLEAR ORDER
    ===================================== */

    clearOrder.addEventListener("click", function () {

        Object.keys(cart).forEach(function (name) {
            delete cart[name];
        });

        updateCart();

    });


    /* =====================================
       SUBMIT ORDER REQUEST
    ===================================== */

    orderForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedItems = Object.keys(cart);

        if (selectedItems.length === 0) {

            orderMessage.textContent =
                "Please add at least one dish to your order before continuing.";

            orderMessage.style.color = "#791B36";

            document.getElementById("order-menu").scrollIntoView({
                behavior: "smooth"
            });

            return;

        }


        const customerName =
            document.getElementById("customerName").value.trim();

        const customerPhone =
            document.getElementById("customerPhone").value.trim();

        const customerAddress =
            document.getElementById("customerAddress").value.trim();

        const customerNotes =
            document.getElementById("customerNotes").value.trim();


        if (!customerName || !customerPhone || !customerAddress) {
            return;
        }


        let orderDetails = "";

        selectedItems.forEach(function (name) {

            orderDetails +=
                "\n- " + name + " × " + cart[name];

        });


        const confirmation =
            "ORDER REQUEST SUMMARY\n\n" +
            "Name: " + customerName + "\n" +
            "Phone: " + customerPhone + "\n" +
            "Address: " + customerAddress + "\n\n" +
            "Selected dishes:" +
            orderDetails +
            "\n\nSpecial requests: " +
            (customerNotes || "None");


        orderMessage.textContent =
            "Your order request has been prepared. Please review the details below.";

        orderMessage.style.color = "#791B36";


        const confirmationWindow = document.createElement("div");
        confirmationWindow.className = "order-confirmation";

        const heading = document.createElement("h3");
        heading.textContent = "Your order request";

        const details = document.createElement("pre");
        details.textContent = confirmation;

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.textContent = "CLOSE";

        closeButton.addEventListener("click", function () {
            confirmationWindow.remove();
        });

        confirmationWindow.appendChild(heading);
        confirmationWindow.appendChild(details);
        confirmationWindow.appendChild(closeButton);

        document.body.appendChild(confirmationWindow);

    });


    /* INITIAL CART */

    updateCart();

});
