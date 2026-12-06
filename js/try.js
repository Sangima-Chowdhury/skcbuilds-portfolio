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

    function money(amount) {
        return "£" + amount.toFixed(2);
    }

    function makeItem(item) {
        var row = document.createElement("li");
        row.className = "item";

        var emoji = document.createElement("span");
        emoji.setAttribute("aria-hidden", "true");
        emoji.textContent = item[0];

        var name = document.createElement("span");
        name.className = "nm";
        name.textContent = item[1];

        var note = document.createElement("span");
        note.textContent = item[2];
        name.appendChild(note);

        var price = document.createElement("span");
        price.className = "pr";
        price.textContent = money(item[3]);

        row.appendChild(emoji);
        row.appendChild(name);
        row.appendChild(price);
        return row;
    }
    // Render the phone with the selected shop type and colour
    function render() {
        var kind = document.querySelector('input[name="kind"]:checked').value;
        var colour = document.querySelector('input[name="colour"]:checked').value;
        var shop = shops[kind];

        phone.style.setProperty("--brand", colour);
        document.getElementById("ph-name").textContent = shop.name;
        document.getElementById("ph-emoji").textContent = shop.emoji;
        document.getElementById("ph-tag").textContent = shop.tag;
        document.getElementById("ph-open").textContent = shop.open;

        list.textContent = "";
        shop.menu.slice(0, 3).forEach(function (item) {
            list.appendChild(makeItem(item));
        });
    }
    // Add event listeners to the input elements to call render() when they change
    Array.prototype.forEach.call(picks, function (input) {
        input.addEventListener("change", render);
    });

    render();
}());