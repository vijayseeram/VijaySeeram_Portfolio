const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-navigation");

function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
}

function toggleMenu() {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
}

menuButton.addEventListener("click", toggleMenu);

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isExpanded) {
        closeMenu();
        menuButton.focus();
    }
});

window.matchMedia("(min-width: 561px)").addEventListener("change", (event) => {
    if (event.matches) {
        closeMenu();
    }
});

document.body.classList.add("js-enabled");
