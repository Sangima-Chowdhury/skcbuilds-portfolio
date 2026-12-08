/* dashboard.js: owner dashboard templates with made-up data, one tab per business. */
(function () {
    "use strict";

    var shops = {
        nazrana: {
            title: "Nazrana: owner dashboard",
            flow: ["New", "Preparing", "Ready", "Done"],
            orders: [
                { id: "#41", what: "2 curries and a naan", kind: "Takeaway", pay: "Paid by card (test mode)", step: 0 },
                { id: "#42", what: "Family feast", kind: "Delivery", pay: "Paid by card (test mode)", step: 0 },
                { id: "#43", what: "1 biryani", kind: "Takeaway", pay: "Paid by card (test mode)", step: 1 }
            ],
            alert: "📧 An email alert arrives for every new paid order."
        },
        foodandchaos: {
            title: "Food and Chaos: owner dashboard",
            flow: ["New", "Payment checked", "Cooking", "On the way", "Delivered"],
            orders: [
                { id: "#17", what: "Khichuri and beef", kind: "bKash", pay: "bKash: check the TrxID", step: 0 },
                { id: "#18", what: "Biryani box", kind: "Cash on delivery", pay: "Cash on delivery", step: 0 },
                { id: "#19", what: "Shingara x4", kind: "bKash", pay: "bKash: check the TrxID", step: 2 }
            ],
            alert: "📱 Customers see the order status page update as you tap."
        },
        mabakers: {
            title: "Ma Bakers: owner dashboard",
            flow: ["New", "Baking", "Ready to collect", "Collected"],
            orders: [
                { id: "#08", what: "Birthday cake", kind: "Pick up Sat", pay: "Paid by card (test mode)", step: 0 },
                { id: "#09", what: "Cupcake box x2", kind: "Pick up Fri", pay: "Paid by card (test mode)", step: 1 },
                { id: "#10", what: "Sourdough loaf", kind: "Pick up today", pay: "Paid by card (test mode)", step: 0 }
            ],
            alert: "📧 The customer gets an email confirmation for each order."
        }
    };

    var btn = document.getElementById("peek-btn");
    var box = document.getElementById("dash");

    if (!btn || !box) {
        return;
    }

    var panel = document.getElementById("dash-panel");
    var titleEl = document.getElementById("dash-title");
    var tilesEl = document.getElementById("dash-tiles");
    var ordersEl = document.getElementById("dash-orders");
    var alertEl = document.getElementById("dash-alert");
    var tabs = document.querySelectorAll(".dtab");
    var opens = document.querySelectorAll(".dash-open");
    var current = "nazrana";
    var state = {};

    // Build an element with an optional class and text, so the drawing code stays short
    function make(tag, className, text) {
        var el = document.createElement(tag);
        if (className) {
            el.className = className;
        }
        if (text) {
            el.textContent = text;
        }
        return el;
    }

    function makeTile(label, value) {
        var li = make("li");
        li.appendChild(make("strong", "", String(value)));
        li.appendChild(document.createTextNode(label));
        return li;
    }

    // One order row: what it is, its stage, a button to move it on, and small labels
    function makeOrder(shop, order, last) {
        var finished = order.step === last;
        var row = make("li", finished ? "drow done" : "drow");
        var what = make("span", "what", order.id + " " + order.what);
        var meta = make("span", "meta");
        var jump = 1;
        var verified;
        var button;

        // Cash orders have no bKash payment to check, so they skip that stage
        if (current === "foodandchaos" && order.kind === "Cash on delivery" && order.step === 0) {
            jump = 2;
        }

        what.appendChild(make("small", "", shop.flow[order.step]));
        row.appendChild(what);

        button = make("button", "btn", finished ? shop.flow[last] + " ✓" : "Mark: " + shop.flow[order.step + jump]);
        button.type = "button";
        button.disabled = finished;
        button.setAttribute("data-id", order.id);
        button.addEventListener("click", function () {
            order.step += jump;
            draw(order.id);
        });
        row.appendChild(button);

        meta.appendChild(make("span", "chip", order.kind));
        verified = current === "foodandchaos" && order.kind === "bKash" && order.step >= 1;
        if (order.pay !== order.kind) {
            meta.appendChild(make("span", verified ? "chip ok" : "chip", verified ? "bKash: verified" : order.pay));
        }
        row.appendChild(meta);

        return row;
    }

    // Redraw the title, tiles and orders for the current tab, then put keyboard focus back
    function draw(focusId) {
        var shop = shops[current];
        var orders = state[current];
        var last = shop.flow.length - 1;
        var waiting = orders.filter(function (order) {
            return order.step === 0;
        }).length;
        var finished = orders.filter(function (order) {
            return order.step === last;
        }).length;
        var again;

        titleEl.textContent = shop.title;
        alertEl.textContent = shop.alert;
        tilesEl.textContent = "";
        ordersEl.textContent = "";

        tilesEl.appendChild(makeTile("Orders today", orders.length));
        tilesEl.appendChild(makeTile("Waiting", waiting));
        tilesEl.appendChild(makeTile("Finished", finished));

        orders.forEach(function (order) {
            ordersEl.appendChild(makeOrder(shop, order, last));
        });

        if (focusId) {
            again = ordersEl.querySelector('button[data-id="' + focusId + '"]');
            if (again) {
                again.focus();
            }
        }
    }

    function choose(key, focusTab) {
        current = key;
        Array.prototype.forEach.call(tabs, function (tab) {
            var on = tab.getAttribute("data-dash") === key;
            tab.setAttribute("aria-selected", on ? "true" : "false");
            tab.tabIndex = on ? 0 : -1;
            if (on) {
                panel.setAttribute("aria-labelledby", tab.id);
                if (focusTab) {
                    tab.focus();
                }
            }
        });
        draw();
    }

    function setOpen(show) {
        box.hidden = !show;
        btn.setAttribute("aria-expanded", show ? "true" : "false");
        btn.textContent = show ? "Hide the dashboards" : "Peek at the owner dashboards";
    }

    btn.addEventListener("click", function () {
        setOpen(box.hidden);
    });

    // Tabs: click to choose, Left and Right arrows to move between them
    Array.prototype.forEach.call(tabs, function (tab, index) {
        tab.addEventListener("click", function () {
            choose(tab.getAttribute("data-dash"), false);
        });
        tab.addEventListener("keydown", function (event) {
            var direction = 0;

            if (event.key === "ArrowRight") {
                direction = 1;
            } else if (event.key === "ArrowLeft") {
                direction = -1;
            }
            if (direction !== 0) {
                event.preventDefault();
                choose(tabs[(index + direction + tabs.length) % tabs.length].getAttribute("data-dash"), true);
            }
        });
    });

    // The "See the dashboard template" buttons open the box on the matching tab
    Array.prototype.forEach.call(opens, function (button) {
        button.addEventListener("click", function () {
            setOpen(true);
            choose(button.getAttribute("data-dash"), false);
            box.scrollIntoView({ block: "center" });
        });
    });

    // Copy the orders so moving one along never changes the original data
    Object.keys(shops).forEach(function (key) {
        state[key] = shops[key].orders.map(function (order) {
            return { id: order.id, what: order.what, kind: order.kind, pay: order.pay, step: order.step };
        });
    });

    draw();
}());