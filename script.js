// ===============================
// DARK / LIGHT MODE
// ===============================

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {

    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

} else if (
    window.matchMedia("(prefers-color-scheme: dark)").matches
) {

    document.documentElement.setAttribute(
        "data-theme",
        "dark"
    );

}


// Update theme icon

function updateThemeIcon() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        themeIcon.textContent = "☀";

    } else {

        themeIcon.textContent = "☾";

    }

}


updateThemeIcon();


// Toggle theme

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    let newTheme;

    if (currentTheme === "dark") {

        newTheme = "light";

    } else {

        newTheme = "dark";

    }

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

    updateThemeIcon();

});


// ===============================
// MOBILE NAVIGATION
// ===============================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close mobile menu

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});


// Close menu after clicking a link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// ===============================
// SCROLL FADE-IN ANIMATION
// ===============================

const revealElements =
    document.querySelectorAll(".reveal");


const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)");


// Do not animate if user prefers reduced motion

if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion.matches
) {

    const observer = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


// ===============================
// CURRENT YEAR IN FOOTER
// ===============================

const footerYear = document.querySelector(".footer span");

if (footerYear) {

    footerYear.textContent = "© " + new Date().getFullYear();

}