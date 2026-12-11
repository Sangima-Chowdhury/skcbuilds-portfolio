/*How I build. Tap a part of WithMe, break it, see how I planned for it. */
(function () {
    "use strict";

    var info = {
        person: {
            title: "Person",
            what: "Asks for help on their phone",
            risk: "Not everyone is techy",
            fix: "Short form, plain words"
        },
        app: {
            title: "App",
            what: "Checks what was sent",
            risk: "Empty or broken messages",
            fix: "Checks everything before saving"
        },
        data: {
            title: "Memory",
            what: "Keeps every request safe",
            risk: "Information gets lost",
            fix: "A real database, not a spreadsheet"
        },
        ai: {
            title: "AI helper",
            what: "Summarises and answers questions",
            risk: "Ran out of memory on the small server",
            fix: "Added an off switch. Site kept working."
        },
        home: {
            title: "Hosting",
            what: "Keeps the site online",
            risk: "Free server was too small",
            fix: "Moved to my own AWS server"
        }
    };

    var nodes = Array.prototype.slice.call(document.querySelectorAll(".node"));
    var emptyEl = document.getElementById("detail-empty");
    var bodyEl = document.getElementById("detail-body");
    var titleEl = document.getElementById("d-title");
    var whatEl = document.getElementById("d-what");
    var riskEl = document.getElementById("d-risk");
    var fixEl = document.getElementById("d-fix");
    var fixRow = document.getElementById("d-fixrow");
    var breakBtn = document.getElementById("d-break");
    var linkEl = document.getElementById("d-link");
    var tallyEl = document.getElementById("tally");

    if (nodes.length === 0 || !emptyEl || !bodyEl ||
        !titleEl || !whatEl || !riskEl || !fixEl || !fixRow || !breakBtn || !linkEl || !tallyEl) {
        return;
    }

    var current = "";
    var done = {};
    var count = 0;

    function findNode(id) {
        return nodes.filter(function (node) {
            return node.getAttribute("data-id") === id;
        })[0];
    }

    // Show the details of one part and mark it as the selected one
    function show(id) {
        current = id;

        nodes.forEach(function (node) {
            node.setAttribute
                ("aria-pressed", node.getAttribute("data-id") === id ? "true" : "false");
            node.classList.remove("broken");
        });

        emptyEl.hidden = true;
        bodyEl.hidden = false;
        titleEl.textContent = info[id].title;
        whatEl.textContent = info[id].what;
        riskEl.textContent = info[id].risk;
        fixEl.textContent = info[id].fix;
        fixRow.hidden = !done[id];
        breakBtn.hidden = Boolean(done[id]);
        linkEl.hidden = !done[id];
    }

    // Break the selected part, wait a moment, then show how it was protected
    function breakIt() {
        var id = current;
        var node = findNode(id);

        if (!node || done[id]) {
            return;
        }
        node.classList.add("broken");
        breakBtn.disabled = true;

        setTimeout(function () {
            node.classList.remove("broken");
            node.classList.add("fixed");
            done[id] = true;
            count += 1;
            breakBtn.disabled = false;
            tallyEl.textContent = count === nodes.length ? "All "
                + nodes.length + " protected 🛡️" : "Protected: " + count + " of " + nodes.length;

            if (current === id) {
                show(id);
                node.focus();
            }
        }, 900);
    }

    nodes.forEach(function (node) {
        node.addEventListener("click", function () {
            show(node.getAttribute("data-id"));
        });
    });

    breakBtn.addEventListener("click", breakIt);
}());