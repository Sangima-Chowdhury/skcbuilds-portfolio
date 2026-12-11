/* realfake.js: Real or fake. Six made-up examples. Pick your answer, then see the warning signs. */
(function () {
    "use strict";

    var cards = [
        {
            src: "Shop advert",
            emoji: "🎧",
            text: "Designer headphones £19",
            sub: "Was £299. Only 2 left! Offer ends in 04:59",
            fake: true,
            flags: [
                "The price is far too good to be true.",
                "The countdown is there to rush you."
            ],
            tip: "Rushing is how scammers stop you thinking."
        },
        {
            src: "Email from a shop you ordered from last week",
            emoji: "📦",
            text: "Your coat has been sent",
            sub: "Track it from your account in the shop's app. Nothing to pay.",
            fake: false,
            flags: [
                "You really did order it.",
                "It asks for no money and no card details."
            ],
            tip: "Real messages rarely ask you to pay in a hurry."
        },
        {
            src: "Text message from a number you don't know",
            emoji: "📱",
            text: "Swift Parcel: your parcel is held",
            sub: "Pay a £1.45 fee in 24 hours: swift-parcel-fee.example",
            fake: true,
            flags: [
                "You weren't expecting a parcel.",
                "A tiny fee and a strange link are a classic trap."
            ],
            tip: "Never pay through a link in a text. Open the real app or site yourself."
        },
        {
            src: "Video on social media",
            emoji: "🎥",
            text: "A famous person says: send me £100 and I'll send back £1,000",
            sub: "The face and voice look perfect.",
            fake: true,
            flags: [
                "Nobody gives away free money.",
                "Faces and voices can be faked by computers now."
            ],
            tip: "A video looking real does not make it real."
        },
        {
            src: "Post shared by a friend",
            emoji: "📰",
            text: "SHOCKING: banks freeze all accounts on Friday! Share with 10 friends!",
            sub: "No name, no date, no source.",
            fake: true,
            flags: [
                "It is built to scare you.",
                "It begs you to share it before you check."
            ],
            tip: "If a post makes you panic, pause before you share."
        },
        {
            src: "Your local council's website",
            emoji: "🗑️",
            text: "Bin collection moves to Thursdays from 3 March",
            sub: "Posted on the council's own website. Nothing to pay or click.",
            fake: false,
            flags: [
                "It is on the real council site, which you opened yourself.",
                "It is calm, clear and has a date."
            ],
            tip: "Check where it came from, not just how it looks."
        }
    ];

    var progEl = document.getElementById("rf-prog");
    var cardEl = document.getElementById("rf-card");
    var srcEl = document.getElementById("rf-src");
    var emojiEl = document.getElementById("rf-em");
    var textEl = document.getElementById("rf-text");
    var subEl = document.getElementById("rf-sub");
    var btnsEl = document.getElementById("rf-btns");
    var realBtn = document.getElementById("rf-real");
    var fakeBtn = document.getElementById("rf-fake");
    var ansEl = document.getElementById("rf-ans");
    var verdictEl = document.getElementById("rf-verdict");
    var flagsEl = document.getElementById("rf-flags");
    var tipEl = document.getElementById("rf-tip");
    var nextBtn = document.getElementById("rf-next");
    var endEl = document.getElementById("rf-end");
    var scoreEl = document.getElementById("rf-score");
    var againBtn = document.getElementById("rf-again");

    if (!progEl || !cardEl || !srcEl || !emojiEl || !textEl
        || !subEl || !btnsEl || !realBtn || !fakeBtn ||
        !ansEl || !verdictEl || !flagsEl || !tipEl || !nextBtn || !endEl
        || !scoreEl || !againBtn) {
        return;
    }

    var index = 0;
    var correct = 0;

    // Show the current example and its two buttons, hide everything else
    function show(moveFocus) {
        var card = cards[index];

        progEl.textContent = "Example " + (index + 1) + " of " + cards.length;
        srcEl.textContent = card.src;
        emojiEl.textContent = card.emoji;
        textEl.textContent = card.text;
        subEl.textContent = card.sub;
        cardEl.hidden = false;
        btnsEl.hidden = false;
        ansEl.hidden = true;
        endEl.hidden = true;

        if (moveFocus) {
            realBtn.focus();
        }
    }

    // Mark the answer, then list the warning signs
    function answer(saidFake) {
        var card = cards[index];
        var good = saidFake === card.fake;

        if (good) {
            correct += 1;
        }
        ansEl.className = good ? "rf-ans ok" : "rf-ans no";
        verdictEl.textContent = (good ? "Well spotted. " : "Not quite. ")
            + "This one is " + (card.fake ? "FAKE." : "REAL.");
        flagsEl.textContent = "";

        card.flags.forEach(function (flag) {
            var li = document.createElement("li");

            li.textContent = flag;
            flagsEl.appendChild(li);
        });

        tipEl.textContent = card.tip;
        btnsEl.hidden = true;
        ansEl.hidden = false;
        nextBtn.textContent = index === cards.length - 1 ? "See my result" : "Next";
        nextBtn.focus();
    }

    function next() {
        if (index < cards.length - 1) {
            index += 1;
            show(true);
            return;
        }
        cardEl.hidden = true;
        ansEl.hidden = true;
        btnsEl.hidden = true;
        endEl.hidden = false;
        progEl.textContent = "";
        scoreEl.textContent = "You got " + correct
            + " of " + cards.length + ". Three habits keep you safe:";
        againBtn.focus();
    }

    realBtn.addEventListener("click", function () {
        answer(false);
    });

    fakeBtn.addEventListener("click", function () {
        answer(true);
    });

    nextBtn.addEventListener("click", next);

    againBtn.addEventListener("click", function () {
        index = 0;
        correct = 0;
        show(true);
    });

    show(false);
}());