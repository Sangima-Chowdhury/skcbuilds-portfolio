/* try.js: tap a shop type and a colour, and the example phone changes. */
(function () {
    "use strict";

    var shops = {
        cafe: {
            name: "Your Cafe",
            emoji: "☕",
            tag: "Fresh coffee, made for you",
            open: "Open today 8am to 5pm",
            menu: [
                ["☕", "Latte", "Hot or iced", 3.2],
                ["🥐", "Croissant", "Baked this morning", 2.5],
                ["🍰", "Cake", "Slice of the day", 3.8],
                ["🍵", "Green tea", "Pot for one", 2.8],
                ["🥪", "Toastie", "Cheese and tomato", 5.5],
                ["🍪", "Cookie", "Chocolate chunk", 1.8]
            ]
        },
        bakery: {
            name: "Your Bakery",
            emoji: "🧁",
            tag: "Baked fresh every morning",
            open: "Open today 7am to 4pm",
            menu: [
                ["🧁", "Cupcake", "Box of 4", 8.0],
                ["🍞", "Bread", "Fresh loaf", 3.5],
                ["🎂", "Birthday cake", "Order ahead", 28.0],
                ["🥖", "Baguette", "Crusty", 2.2],
                ["🍩", "Doughnuts", "Box of 6", 9.0],
                ["🥧", "Apple pie", "Serves 6", 12.0]
            ]
        },
        salon: {
            name: "Your Salon",
            emoji: "💇",
            tag: "Look good, feel great",
            open: "Open today 9am to 6pm",
            menu: [
                ["✂️", "Cut", "45 minutes", 25.0],
                ["💅", "Nails", "60 minutes", 30.0],
                ["💆", "Relax", "Head massage", 20.0],
                ["🎨", "Colour", "2 hours", 60.0],
                ["🧖", "Facial", "45 minutes", 35.0],
                ["🪒", "Beard trim", "20 minutes", 12.0]
            ]
        },
        flowers: {
            name: "Your Flowers",
            emoji: "💐",
            tag: "Fresh flowers, delivered",
            open: "Open today 9am to 5pm",
            menu: [
                ["🌹", "Roses", "Dozen", 24.0],
                ["🌷", "Tulips", "Bunch of 10", 12.0],
                ["🎁", "Gift set", "With card", 35.0],
                ["🌻", "Sunflowers", "Bunch of 5", 9.0],
                ["💐", "Bouquet", "Mixed seasonal", 28.0],
                ["🪴", "House plant", "Small pot", 14.0]
            ]
        }
    };

    // Get references to the phone, list, and input elements
    var phone = document.getElementById("phone");
    var list = document.getElementById("ph-items");
    var picks = document.querySelectorAll(".try-form input");

    if (!phone || !list) {
        return;
    }

    var menuList = document.getElementById("ph-menu");
    var screens = phone.querySelectorAll(".ph-screen");
    var tabs = phone.querySelectorAll(".ph-tabs button");
    var callMsg = document.getElementById("ph-callmsg");
    var dirMsg = document.getElementById("ph-dirmsg");
    var basketBar = document.getElementById("ph-basketbar");
    var basketList = document.getElementById("ph-list");
    var countEl = document.getElementById("ph-count");
    var totalEl = document.getElementById("ph-total");
    var sumEl = document.getElementById("ph-sum");
    var okMsg = document.getElementById("ph-ok");
    var payMsg = document.getElementById("ph-paymsg");
    var basket = [];
    var timer = null;
    var promoEl = document.getElementById("ph-promo");
    var promoBtn = document.getElementById("own-promo");
    var soldBtn = document.getElementById("own-sold");
    var promoOn = false;
    var soldOn = false;

    function money(amount) {
        return "£" + amount.toFixed(2);
    }

    function updateTotals() {
        var sum = basket.reduce(function (total, line) {
            return total + line.price;
        }, 0);
        countEl.textContent = basket.length;
        totalEl.textContent = money(sum);
        sumEl.textContent = money(sum);
        return sum;
    }

    function say(message) {
        okMsg.textContent = message;
        clearTimeout(timer);
        timer = setTimeout(function () {
            okMsg.textContent = "";
        }, 1500);
    }

    function addItem(item) {
        basket.push({ emoji: item[0], name: item[1], price: item[3] });
        updateTotals();
        say("Added " + item[0] + " " + item[1]);
    }

    function drawBasket() {
        var groups = {};
        var empty;

        basketList.textContent = "";

        if (basket.length === 0) {
            empty = document.createElement("li");
            empty.textContent =
                "Your basket is empty. Add something first.";
            basketList.appendChild(empty);
            return;
        }

        basket.forEach(function (line) {
            var group = groups[line.name];
            if (!group) {
                group = {
                    emoji: line.emoji,
                    name: line.name, qty: 0, total: 0
                };
                groups[line.name] = group;
            }
            group.qty += 1;
            group.total += line.price;
        });

        Object.keys(groups).forEach(function (key) {
            var group = groups[key];
            var row = document.createElement("li");
            var left = document.createElement("span");
            var right = document.createElement("span");

            left.textContent = group.emoji + " " + group.name + " x" + group.qty;
            right.textContent = money(group.total);
            row.appendChild(left);
            row.appendChild(right);
            basketList.appendChild(row);
        });
    }

    // Create a list item for a menu item, with a button to add it to the basket
    function makeItem(item) {
        var row = document.createElement("li");
        var button = document.createElement("button");
        var emoji = document.createElement("span");
        var name = document.createElement("span");
        var note = document.createElement("span");
        var price = document.createElement("span");
        var add = document.createElement("span");

        button.type = "button";
        button.className = "item";
        button.setAttribute("aria-label", "Add "
            + item[1] + ", " + money(item[3]) + ", to basket");

        emoji.setAttribute("aria-hidden", "true");
        emoji.textContent = item[0];

        name.className = "nm";
        name.textContent = item[1];
        note.textContent = item[2];
        name.appendChild(note);

        price.className = "pr";
        price.textContent = money(item[3]);

        add.className = "add";
        add.setAttribute("aria-hidden", "true");
        add.textContent = "+";

        button.appendChild(emoji);
        button.appendChild(name);
        button.appendChild(price);
        button.appendChild(add);
        button.addEventListener("click", function () {
            addItem(item);
        });

        row.appendChild(button);
        return row;
    }

    // Show the selected screen and update the tabs to indicate which 1 is current
    function go(name) {
        Array.prototype.forEach.call(screens, function (screen) {
            screen.hidden = screen.getAttribute("data-screen") !== name;
        });
        Array.prototype.forEach.call(tabs, function (tab) {
            if (tab.getAttribute("data-go") === name) {
                tab.setAttribute("aria-current", "page");
            } else {
                tab.removeAttribute("aria-current");
            }
        });
        callMsg.textContent = "";
        dirMsg.textContent = "";
        basketBar.hidden = !(name === "home" || name === "menu");
        if (name === "basket") {
            drawBasket();
            payMsg.textContent = "";
        }
    }

    // Make the phone match the owner's choices: promo banner and the first item sold out
    function applyOwner() {
        promoEl.hidden = !promoOn;
        [list.querySelector(".item"),
        menuList.querySelector(".item")].forEach(function (el) {
            if (el) {
                el.classList.toggle("soldout", soldOn);
                el.disabled = soldOn;
            }
        });
        promoBtn.setAttribute("aria-pressed", promoOn ? "true" : "false");
        soldBtn.setAttribute("aria-pressed", soldOn ? "true" : "false");
    }


    // Render the phone with the selected shop and colour, and update the list of items and menu
    function render() {
        var kind = document.querySelector
            ('input[name="kind"]:checked').value;
        var colour = document.querySelector
            ('input[name="colour"]:checked').value;
        var shop = shops[kind];

        phone.style.setProperty("--brand", colour);
        document.getElementById("ph-name").textContent = shop.name;
        document.getElementById("ph-callname").textContent = shop.name;
        document.getElementById("ph-findname").textContent = shop.name;
        document.getElementById("ph-emoji").textContent = shop.emoji;
        document.getElementById("ph-tag").textContent = shop.tag;
        document.getElementById("ph-open").textContent = shop.open;
        document.getElementById("ph-findopen").textContent = shop.open;

        list.textContent = "";
        menuList.textContent = "";
        shop.menu.forEach(function (item, index) {
            if (index < 3) {
                list.appendChild(makeItem(item));
            }
            menuList.appendChild(makeItem(item));
        });

        basket = [];
        updateTotals();
        okMsg.textContent = "";
        payMsg.textContent = "";

        applyOwner();

        go("home");
    }

    // Add event listeners to the input elements to call render() when they change
    Array.prototype.forEach.call(picks, function (input) {
        input.addEventListener("change", render);
    });

    // Surprise me: pick a random shop and a random colour, then redraw the phone
    document.getElementById
        ("surprise").addEventListener("click", function () {
            var kinds = document.querySelectorAll('input[name="kind"]');
            var colours = document.querySelectorAll('input[name="colour"]');

            kinds[Math.floor(Math.random() * kinds.length)].checked = true;
            colours[Math.floor(Math.random() * colours.length)].checked = true;

            render();
        });

    // Add event listeners to the tabs to call go() when they are clicked
    Array.prototype.forEach.call(tabs, function (tab) {
        tab.addEventListener("click", function () {
            go(tab.getAttribute("data-go"));
        });
    });

    document.getElementById("ph-callbtn").addEventListener
        ("click", function () {
            callMsg.textContent = "Calling... this is a demo, nothing is dialled.";
        });

    document.getElementById("ph-dirbtn").addEventListener("click", function () {
        dirMsg.textContent = "Opening maps... this is a demo.";
    });

    document.getElementById("ph-order").addEventListener("click", function () {
        go("basket");
    });

    // Add an event listener on pay button to clear the basket and show a confirm message
    document.getElementById("ph-pay").addEventListener("click", function () {
        var sum;

        if (basket.length === 0) {
            payMsg.textContent = "Add something to your basket first.";
            return;
        }

        sum = updateTotals();
        basket = [];
        updateTotals();
        drawBasket();
        payMsg.textContent = "✅ Order confirmed (" + money(sum)
            + "). Demo only: no payment was taken and nothing was sent.";
    });

    promoBtn.addEventListener("click", function () {
        promoOn = !promoOn;
        applyOwner();
    });

    soldBtn.addEventListener("click", function () {
        soldOn = !soldOn;
        applyOwner();
    });

    render();
}());