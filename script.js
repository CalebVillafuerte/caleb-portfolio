
// =====================================
// CALEB VILLAFUERTE - PORTFOLIO
// SECTION NAVIGATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const sections = Array.from(
        document.querySelectorAll(".page-section")
    );

    const navLinks = Array.from(
        document.querySelectorAll("[data-section]")
    );

    const menu = document.querySelector(".main-nav");
    const menuToggle = document.querySelector(".menu-toggle");


    // FUNCTION TO DISPLAY SELECTED SECTION
    function showSection(sectionName, updateAddress = true) {

        const target = document.getElementById(sectionName);

        if (!target || !target.classList.contains("page-section")) {
            return;
        }

        // Hide all sections except the selected one
        sections.forEach((section) => {

            const isActive = section.id === sectionName;

            section.hidden = !isActive;

            section.classList.toggle("is-active", isActive);

        });


        // Update active navigation link
        document.querySelectorAll(".nav-link").forEach((link) => {

            const isActive = link.dataset.section === sectionName;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }

        });


        // Close mobile navigation after selecting a section
        menu?.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");

        menuToggle?.setAttribute(
            "aria-label",
            "Open navigation menu"
        );


        // Update URL hash
        if (updateAddress) {

            history.replaceState(
                null,
                "",
                `#${sectionName}`
            );

        }


        // Return to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // NAVIGATION CLICK EVENTS
    navLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const sectionName = link.dataset.section;

            if (!sectionName) return;

            event.preventDefault();

            showSection(sectionName);

        });

    });


    // MOBILE MENU TOGGLE
    menuToggle?.addEventListener("click", () => {

        const isOpen = menu.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });


    // OPEN THE CORRECT SECTION FROM THE URL
    const initialSection = window.location.hash.replace("#", "");

    const validInitialSection = sections.some(
        (section) => section.id === initialSection
    );

    showSection(
        validInitialSection ? initialSection : "home",
        false
    );


    // SUPPORT BROWSER BACK AND FORWARD NAVIGATION
    window.addEventListener("hashchange", () => {

        const sectionName = window.location.hash.replace("#", "");

        if (
            sections.some(
                (section) => section.id === sectionName
            )
        ) {

            showSection(sectionName, false);

        }

    });

});
