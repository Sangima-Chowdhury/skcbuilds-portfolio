/* theme-init.js: puts the saved colour theme on the page before it paints,
   so there is no flash of the wrong colours. */
(function () {
    "use strict";

    document.documentElement.classList.add("js");

    try {
        if (localStorage.getItem("skc-theme") === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        }
    } catch (ignore) {
        // Storage is blocked, so the page stays light
    }
}());