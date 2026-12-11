/* sketch.js: looping animated sketches in the project cards. Each one shows how a project works, by step */
(function () {
    "use strict";

    // The steps for each sketch. The key matches data-sketch in index.html
    var sketches = {
        roleradar: {
            name: "RoleRadar",
            steps: [
                {
                    title: "Paste a job link",
                    lines: ["Job link: example.com/jobs/analyst"]
                },
                {
                    title: "The agent researches the company",
                    lines: ["Claude picks the tools, step by step",
                        "Searches the company and flags red flags"]
                },
                {
                    title: "It scores how well your CV fits",
                    lines: ["Your CV against the role", "Example fit score: 7 out of 10"]
                },
                {
                    title: "It writes a cover letter",
                    lines: ["Tailored to this role"]
                }
            ]
        },
        mizan: {
            name: "Mizan",
            steps: [
                {
                    title: "A new campaign comes in",
                    lines: ["Example: a new fundraising campaign is submitted"]
                },
                {
                    title: "The system checks it",
                    lines: ["Scores the fraud risk", "Scores the policy risk"]
                },
                {
                    title: "Risky ones go to a review queue",
                    lines: ["Staff see the risky campaigns first"]
                },
                {
                    title: "Staff ask in plain English",
                    lines: ["Example question: which campaigns need review?",
                        "A person makes the final decision"]
                }
            ]
        },
        banglense: {
            name: "BangLense",
            steps: [
                {
                    title: "Take a photo of a letter",
                    lines: ["Example: a letter from the council"]
                },
                {
                    title: "The app reads the letter",
                    lines: ["It picks out what the letter says"]
                },
                {
                    title: "It explains it in plain Bangla",
                    lines: ["Short and simple, not official language"]
                },
                {
                    title: "It reads the explanation out loud",
                    lines: ["So you can listen instead of reading"]
                }
            ]
        },
        withme: {
            name: "WithMe",
            steps: [
                {
                    title: "Someone posts a need",
                    lines: ["Example: help needed with a form", "A photo can be added"]
                },
                {
                    title: "AI writes a one-sentence summary",
                    lines: ["So helpers see the point quickly"]
                },
                {
                    title: "Neighbours reply directly",
                    lines: ["Comments and direct messages", "No middleman and no fees"]
                },
                {
                    title: "The chatbot answers questions",
                    lines: ["It answers from the project's own documents"]
                }
            ]
        }
    };

    var reduce = Boolean(window.matchMedia && window.matchMedia
        ("(prefers-reduced-motion: reduce)").matches);
    var holders = Array.prototype.slice.call
        (document.querySelectorAll("[data-sketch]"));

    // Build one sketch inside its holder
    function build(holder) {
        var data = sketches[holder.getAttribute("data-sketch")];
        var stage = document.createElement("div");
        var stepEl = document.createElement("p");
        var titleEl = document.createElement("p");
        var body = document.createElement("div");
        var bar = document.createElement("div");
        var dotsEl = document.createElement("div");
        var toggle = document.createElement("button");
        var caption = document.createElement("p");
        var dots = [];
        var index = 0;
        var timer = null;
        var paused = false;

        if (!data) {
            return;
        }

        // Show one step: its heading, then its lines fading in one after another
        function show(n) {
            var step = data.steps[n];

            index = n;
            stepEl.textContent = "Step " + (n + 1) + " of " + data.steps.length;
            titleEl.textContent = step.title;
            body.textContent = "";

            step.lines.forEach(function (text, k) {
                var line = document.createElement("p");

                line.className = "sketch-line in";
                line.textContent = text;
                body.appendChild(line);
                setTimeout(function () {
                    line.classList.remove("in");
                }, reduce ? 0 : 150 + k * 350);
            });

            dots.forEach(function (dot, k) {
                dot.setAttribute("aria-current", k === n ? "true" : "false");
            });
        }

        function stop() {
            if (timer !== null) {
                clearInterval(timer);
                timer = null;
            }
        }

        function start() {
            stop();
            timer = setInterval(function () {
                show((index + 1) % data.steps.length);
            }, 3200);
        }

        // Pause or play, and keep the button label in step
        function setPaused(value) {
            paused = value;
            toggle.textContent = value ? "Play animation" : "Pause animation";
            if (value) {
                stop();
            } else {
                start();
            }
        }

        holder.className = "sketch";
        holder.setAttribute("role", "group");
        holder.setAttribute("aria-label",
            "Animated sketch of how " + data.name + " works");

        stage.className = "sketch-stage";
        stepEl.className = "sketch-step";
        titleEl.className = "sketch-title";
        body.className = "sketch-body";
        bar.className = "sketch-bar";
        dotsEl.className = "sketch-dots";
        caption.className = "muted sketch-caption";
        caption.textContent = "Animated sketch of how "
            + data.name + " works. The example content is made up.";

        data.steps.forEach(function (ignore, n) {
            var dot = document.createElement("button");

            dot.type = "button";
            dot.className = "sketch-dot";
            dot.setAttribute("aria-label", "Show step " + (n + 1));
            dot.addEventListener("click", function () {
                setPaused(true);
                show(n);
            });
            dotsEl.appendChild(dot);
            dots.push(dot);
        });

        toggle.type = "button";
        toggle.className = "btn sketch-toggle";
        toggle.addEventListener("click", function () {
            setPaused(!paused);
        });

        stage.appendChild(stepEl);
        stage.appendChild(titleEl);
        stage.appendChild(body);
        bar.appendChild(dotsEl);
        bar.appendChild(toggle);
        holder.appendChild(stage);
        holder.appendChild(bar);
        holder.appendChild(caption);

        show(0);
        setPaused(reduce);
    }

    holders.forEach(build);
}());