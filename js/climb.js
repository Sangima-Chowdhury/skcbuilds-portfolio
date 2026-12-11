/* Logic Climb. Say if the expression is true or false to climb the mountain. */
(function () {
    "use strict";

    var TOP = 6;
    var TOTAL_Q = 10;
    var pool = [
        ["True and False", false],
        ["True or False", true],
        ["not True", false],
        ["not (False or False)", true],
        ["7 > 3", true],
        ["2 + 2 == 5", false],
        ["10 % 3 == 1", true],
        ["len(\"code\") == 4", true],
        ["\"a\" in \"cat\"", true],
        ["5 != 5", false],
        ["not (3 < 2)", true],
        ["True and not False", true],
        ["9 // 2 == 4", true],
        ["\"py\" == \"Py\"", false],
        ["(4 > 2) and (1 > 3)", false],
        ["3 in [1, 2, 4]", false]
    ];

    var trackEl = document.getElementById("climb-track");
    var climberEl = document.getElementById("climber");
    var statusEl = document.getElementById("climb-status");
    var exprEl = document.getElementById("climb-expr");
    var msgEl = document.getElementById("climb-msg");
    var bestEl = document.getElementById("climb-best");
    var trueBtn = document.getElementById("ans-true");
    var falseBtn = document.getElementById("ans-false");
    var newBtn = document.getElementById("climb-new");

    if (!trackEl || !climberEl || !statusEl ||
        !exprEl || !msgEl || !bestEl || !trueBtn || !falseBtn || !newBtn) {
        return;
    }

    var order = [];
    var qi = 0;
    var rung = 0;
    var best = 0;
    var active = false;

    // Put the questions in a random order (Fisher-Yates shuffle)
    function shuffle(list) {
        var j;
        var temp;

        for (let i = list.length - 1; i > 0; i -= 1) {
            j = Math.floor(Math.random() * (i + 1));
            temp = list[i];
            list[i] = list[j];
            list[j] = temp;
        }
        return list;
    }

    // Draw the rungs of the mountain, one loop instead of seven lines of HTML
    function buildRungs() {
        var bar;

        for (let n = 0; n <= TOP; n += 1) {
            bar = document.createElement("div");
            bar.className = "rung";
            bar.style.setProperty("--i", String(n));
            trackEl.insertBefore(bar, climberEl);
        }
    }

    // Update the climber, the buttons and the status text
    function render() {
        climberEl.style.bottom = "calc(" + rung + " * 14.5% + 6px)";
        trueBtn.disabled = !active;
        falseBtn.disabled = !active;

        if (active) {
            statusEl.textContent = "Question " + (qi + 1)
                + " of " + TOTAL_Q + ". You are on rung "
                + rung + " of " + TOP + ".";
        } else {
            statusEl.textContent = "Finished. You ended on rung "
                + rung + " of " + TOP + ".";
        }

        if (best > 0) {
            bestEl.textContent = "Your best this visit: rung "
                + best + " of " + TOP + ".";
        }
    }

    function newGame(moveFocus) {
        order = shuffle(pool.slice()).slice(0, TOTAL_Q);
        qi = 0;
        rung = 0;
        active = true;
        exprEl.textContent = order[0][0];
        msgEl.textContent = "Ready when you are.";
        render();

        if (moveFocus) {
            trueBtn.focus();
        }
    }

    // The buttons switch off at the end, so move focus to New game
    function finish(message) {
        active = false;
        if (rung > best) {
            best = rung;
        }
        exprEl.textContent = (
            rung === TOP
                ? "Summit!"
                : "Game over"
        );
        msgEl.textContent = message + " Your score is "
            + rung + " out of " + TOP + ".";
        render();
        newBtn.focus();
    }

    function answer(value) {
        var right;
        var feedback;

        if (!active) {
            return;
        }
        right = order[qi][1];

        if (value === right) {
            rung += 1;
            feedback = "Correct! You climb to rung " + rung + ".";
        } else {
            rung = Math.max(0, rung - 1);
            feedback = "Not quite: it is "
                + (right ? "True" : "False")
                + ". You are on rung " + rung + ".";
        }
        qi += 1;

        if (rung === TOP) {
            finish("You reached the summit!");
            return;
        }
        if (qi === TOTAL_Q) {
            finish("That was the last question.");
            return;
        }
        exprEl.textContent = order[qi][0];
        msgEl.textContent = feedback;
        render();
    }

    trueBtn.addEventListener("click", function () {
        answer(true);
    });

    falseBtn.addEventListener("click", function () {
        answer(false);
    });

    newBtn.addEventListener("click", function () {
        newGame(true);
    });

    buildRungs();
    newGame(false);
}());