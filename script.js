// Mobile navigation and small page enhancements.
(() => {
    "use strict";

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector("#nav-links");

    if (menuButton && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        };

        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("is-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMenu();
        });

        document.addEventListener("click", (event) => {
            if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
        });
    }

    const year = document.querySelector("#current-year");
    if (year) year.textContent = String(new Date().getFullYear());
})();
