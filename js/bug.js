/* Spot the bug. Click the line of code with the mistake in 3 short rounds. */
(function () {
    "use strict";

    var rounds = [
        {
            title: "Round 1 of 3: working out an average",
            lines: [
                "def average(numbers):",
                "    total = 0",
                "    for n in numbers:",
                "        total += n",
                "    return total / len(numbers) + 1"
            ],
            bug: 4,
            hint: "Look at what the last line sends back.",
            why: "It adds 1 to the answer, so every average comes out wrong."
        },
        {
            title: "Round 2 of 3: checking an age",
            lines: [
                "def is_adult(age):",
                "    if age > 18:",
                "        return True",
                "    return False"
            ],
            bug: 1,
            hint: "What happens for someone who is exactly 18?",
            why: "It should be age >= 18. As written, an 18 year old is not counted as an adult."
        },
        {
            title: "Round 3 of 3: adding up prices",
            lines: [
                "prices = [4, 9, 7]",
                "total = 0",
                "for i in range(len(prices) + 1):",
                "    total += prices[i]",
                "print(total)"
            ],
            bug: 2,
            hint: "How many prices are there, and how many times does the loop run?",
            why: "The loop runs one time too many and crashes. It should be range(len(prices))."
        }
    ];

    var codeEl = document.getElementById("bug-code");
    var roundEl = document.getElementById("bug-round");
    var msgEl = document.getElementById("bug-msg");
    var hintBtn = document.getElementById("bug-hint");
    var nextBtn = document.getElementById("bug-next");

    if (!codeEl || !roundEl || !msgEl || !hintBtn || !nextBtn) {
        return;
    }

    var round = 0;
    var found = false;
    var finished = false;
    var totalTries = 0;

    // The player picked a line: mark it right or wrong and say what happened
    function pick(index, button) {
        var current = rounds[round];

        if (found || button.getAttribute("aria-disabled") === "true") {
            return;
        }
        totalTries += 1;

        if (index === current.bug) {
            found = true;
            button.classList.add("right");
            msgEl.textContent = "Yes, line " + (index + 1) + "! " + current.why;
            hintBtn.hidden = true;
            nextBtn.textContent = round === rounds.length - 1 ? "See my result" : "Next round";
            nextBtn.hidden = false;
            nextBtn.focus();
        } else {
            button.classList.add("wrong");
            button.setAttribute("aria-disabled", "true");
            msgEl.textContent = "Not line " + (index + 1) + ". Try another line.";
        }
    }

    // Draw the lines of the current round as buttons, so the keyboard works too
    function showRound(moveFocus) {
        var current = rounds[round];

        found = false;
        roundEl.textContent = current.title;
        codeEl.textContent = "";

        current.lines.forEach(function (text, index) {
            var button = document.createElement("button");
            var number = document.createElement("span");
            var code = document.createElement("code");

            button.type = "button";
            button.className = "code-line";
            button.setAttribute("aria-label", "Line "
                + (index + 1) + ": " + text.trim());
            number.className = "ln";
            number.textContent = index + 1;
            code.textContent = text;
            button.appendChild(number);
            button.appendChild(code);
            button.addEventListener("click", function () {
                pick(index, button);
            });
            codeEl.appendChild(button);
        });

        msgEl.textContent = "Click the line you think has the bug.";
        nextBtn.hidden = true;
        hintBtn.hidden = false;

        if (moveFocus) {
            codeEl.querySelector("button").focus();
        }
    }

    nextBtn.addEventListener("click", function () {
        if (finished) {
            finished = false;
            round = 0;
            totalTries = 0;
            showRound(true);
            return;
        }
        if (round < rounds.length - 1) {
            round += 1;
            showRound(true);
            return;
        }
        finished = true;
        codeEl.textContent = "";
        roundEl.textContent = "All done";
        msgEl.textContent = "You found all " + rounds.length + " bugs in "
            + totalTries + " tries (" + rounds.length + " is perfect).";
        hintBtn.hidden = true;
        nextBtn.textContent = "Play again";
    });

    hintBtn.addEventListener("click", function () {
        msgEl.textContent = "Hint: " + rounds[round].hint;
    });

    showRound(false);
}());