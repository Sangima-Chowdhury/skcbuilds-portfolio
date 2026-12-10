/* theme.js: Dark mode button. Switches the theme and remembers the choice in the browser. */
(function () {
    "use strict";

    var button = document.getElementById("theme-btn");
    var root = document.documentElement;

    if (!button) {
        return;
    }

    // Turn dark mode on or off and tell screen readers which it is
    function setTheme(dark) {
        if (dark) {
            root.setAttribute("data-theme", "dark");
        } else {
            root.removeAttribute("data-theme");
        }
        button.textContent = dark ? "Light mode" : "Dark mode";
    }

    button.hidden = false;
    setTheme(root.getAttribute("data-theme") === "dark");

    button.addEventListener("click", function () {
        var dark = root.getAttribute("data-theme") !== "dark";

        setTheme(dark);
        try {
            localStorage.setItem("skc-theme", dark ? "dark" : "light");
        } catch (ignore) {
            // Storage is blocked, so the choice lasts until the page closes
        }
    });
}());