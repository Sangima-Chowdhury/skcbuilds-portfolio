/* menu.js: Menu button for phones. Opens and closes the main menu. */
(function () {
    "use strict";

    var button = document.getElementById("menu-btn");
    var nav = document.getElementById("site-nav");

    if (!button || !nav) {
        return;
    }

    // Open or close the menu and tell screen readers which it is
    function setOpen(open) {
        nav.classList.toggle("collapsed", !open);
        button.setAttribute("aria-expanded", open ? "true" : "false");
    }

    nav.classList.add("dropdown");
    button.hidden = false;
    setOpen(false);

    button.addEventListener("click", function () {
        setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    // Choosing a link closes the menu so it does not cover the page
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
        link.addEventListener("click", function () {
            setOpen(false);
        });
    });


    // Clicking anywhere outside the menu closes it
    document.addEventListener("click", function (event) {
        if (!nav.contains(event.target) && !button.contains(event.target)) {
            setOpen(false);
        }
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && button.getAttribute
            ("aria-expanded") === "true") {
            setOpen(false);
            button.focus();
        }
    });
}());