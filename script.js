/* =========================================================
   FOOD HUB - PROJECT 2
   JAVASCRIPT
   ========================================================= */


/* =========================================================
   ELEMENTS
   ========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");

const navItems = document.querySelectorAll(".nav-link");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const foodCards =
    document.querySelectorAll(".food-card");

const orderButtons =
    document.querySelectorAll(".order-btn");

const modal =
    document.getElementById("orderModal");

const modalClose =
    document.getElementById("modalClose");

const modalItemName =
    document.getElementById("modalItemName");

const modalItemPrice =
    document.getElementById("modalItemPrice");

const decreaseQty =
    document.getElementById("decreaseQty");

const increaseQty =
    document.getElementById("increaseQty");

const quantityDisplay =
    document.getElementById("quantity");

const totalPrice =
    document.getElementById("totalPrice");

const placeOrder =
    document.getElementById("placeOrder");

const toast =
    document.getElementById("toast");


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

menuToggle.addEventListener("click", function () {

    const isOpen =
        menuToggle.classList.toggle("active");

    navLinks.classList.toggle("active");

    document.body.classList.toggle("menu-open");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});


/* Close mobile menu */

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        menuToggle.classList.remove("active");

        navLinks.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =========================================================
   HEADER ON SCROLL
   ========================================================= */

window.addEventListener("scroll", function () {

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================================
   MENU CATEGORY FILTER
   ========================================================= */

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        /* Remove active from all buttons */

        categoryButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        /* Add active to clicked button */

        button.classList.add("active");


        /* Get selected category */

        const selectedCategory =
            button.getAttribute("data-category");


        /* Filter food cards */

        foodCards.forEach(function (card) {

            const cardCategory =
                card.getAttribute("data-category");


            if (
                selectedCategory === "all" ||
                cardCategory === selectedCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =========================================================
   ORDER SYSTEM
   ========================================================= */

let currentPrice = 0;

let currentQuantity = 1;


/* Open order modal */

orderButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const itemName =
            button.getAttribute("data-name");

        const itemPrice =
            Number(
                button.getAttribute("data-price")
            );


        /* Store current item */

        currentPrice = itemPrice;

        currentQuantity = 1;


        /* Update modal */

        modalItemName.textContent =
            itemName;

        modalItemPrice.textContent =
            itemPrice;

        quantityDisplay.textContent =
            currentQuantity;

        totalPrice.textContent =
            currentPrice;


        /* Open modal */

        modal.classList.add("show");

        document.body.classList.add("menu-open");

    });

});


/* =========================================================
   CLOSE MODAL
   ========================================================= */

function closeModal() {

    modal.classList.remove("show");

    document.body.classList.remove("menu-open");

}


modalClose.addEventListener(
    "click",
    closeModal
);


/* Close by clicking outside */

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        closeModal();

    }

});


/* Close with Escape */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


/* =========================================================
   QUANTITY - DECREASE
   ========================================================= */

decreaseQty.addEventListener("click", function () {

    if (currentQuantity > 1) {

        currentQuantity--;

        updateOrderTotal();

    }

});


/* =========================================================
   QUANTITY - INCREASE
   ========================================================= */

increaseQty.addEventListener("click", function () {

    if (currentQuantity < 10) {

        currentQuantity++;

        updateOrderTotal();

    }

});


/* =========================================================
   UPDATE TOTAL
   ========================================================= */

function updateOrderTotal() {

    quantityDisplay.textContent =
        currentQuantity;


    const total =
        currentPrice * currentQuantity;


    totalPrice.textContent =
        total.toLocaleString();

}


/* =========================================================
   PLACE ORDER
   ========================================================= */

placeOrder.addEventListener("click", function () {

    const orderedItem =
        modalItemName.textContent;

    const orderedQuantity =
        currentQuantity;


    /*
       This is a front-end demonstration.
       No real payment or database is connected.
    */

    console.log(
        "Order:",
        orderedItem,
        "Quantity:",
        orderedQuantity,
        "Total:",
        currentPrice * currentQuantity
    );


    /* Close modal */

    closeModal();


    /* Show success message */

    toast.classList.add("show");


    /* Hide toast after 3 seconds */

    setTimeout(function () {

        toast.classList.remove("show");

    }, 3000);

});


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

const sections =
    document.querySelectorAll("section[id]");


function updateActiveLink() {

    const scrollPosition =
        window.scrollY + 150;


    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        const sectionId =
            section.getAttribute("id");


        if (
            scrollPosition >= sectionTop &&
            scrollPosition <
            sectionTop + sectionHeight
        ) {

            navItems.forEach(function (link) {

                link.classList.remove("active");

            });


            const activeLink =
                document.querySelector(
                    `.nav-link[href="#${sectionId}"]`
                );


            if (activeLink) {

                activeLink.classList.add("active");

            }

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveLink
);


/* =========================================================
   CLOSE MENU ON RESIZE
   ========================================================= */

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

        menuToggle.classList.remove("active");

        navLinks.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});