const menuButton = document.getElementById("menu-toggle");
const menuLinks = document.getElementById("navigation-links");

const smallScreen = window.matchMedia("(max-width: 40rem)");

// Set the menu's starting state for the current screen size.
function updateMenuLayout() {
    menuButton.hidden = !smallScreen.matches;
    menuLinks.hidden = smallScreen.matches;

    menuButton.setAttribute(
        "aria-expanded",
        String(!smallScreen.matches)
    );
}

// Open or close the links when the button is activated.
menuButton.addEventListener("click", function () {
    const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

    menuLinks.hidden = isOpen;
    menuButton.setAttribute("aria-expanded", String(!isOpen));
});

// Update the layout when the screen crosses our breakpoint.
smallScreen.addEventListener("change", updateMenuLayout);

updateMenuLayout();