/* skills.js: Skills with proof. Tap a skill to see the projects that use it. */
(function () {
    "use strict";

    var projects = [
        {
            id: "withme",
            name: "WithMe",
            url: "https://withme.skcbuilds.uk",
            skills: ["Python", "Flask", "SQLAlchemy", "PostgreSQL",
                "Claude API", "RAG", "LangChain", "ChromaDB",
                "OpenAI embeddings", "Logins and passwords",
                "Email verification", "Content filter", "Resend email",
                "Photo storage (Cloudinary)", "AWS EC2",
                "Nginx", "Linux (Ubuntu)", "HTTPS (Certbot)", "Render",
                "Git and GitHub"]
        },
        {
            id: "roleradar",
            name: "RoleRadar",
            url: "https://roleradar.skcbuilds.uk",
            skills: ["Python", "Flask", "Claude API",
                "Agentic tool use", "Serper API", "BeautifulSoup", "AWS EC2",
                "Nginx", "Linux (Ubuntu)", "HTTPS (Certbot)", "Render"]
        },
        {
            id: "mizan",
            name: "Mizan",
            url: "https://mizan.skcbuilds.uk",
            skills: ["Python", "Flask", "PostgreSQL",
                "Claude API", "Agentic tool use", "JavaScript", "HTML and CSS",
                "SVG graphics", "Render"]
        },
        {
            id: "banglense",
            name: "BangLense",
            url: "https://banglense.skcbuilds.uk",
            skills: ["Python", "Flask", "Claude API",
                "Multimodal AI", "AWS EC2", "Nginx", "Linux (Ubuntu)",
                "HTTPS (Certbot)", "Render"]
        },
        {
            id: "mabakers",
            name: "Ma Bakers",
            url: "https://mabakers.skcbuilds.uk",
            skills: ["Python", "Flask", "PostgreSQL",
                "JavaScript", "Stripe Checkout (test mode)", "Resend email",
                "Logins and passwords"]
        },
        {
            id: "foodandchaos",
            name: "Food and Chaos",
            url: "https://foodandchaos.skcbuilds.uk",
            skills: ["Installable web app (PWA)",
                "PostgreSQL", "Neon Postgres", "AWS EC2", "Git and GitHub"]
        },
        {
            id: "nazrana",
            name: "Nazrana",
            url: "https://nazranaindian.com",
            skills: ["JavaScript", "Stripe Checkout (test mode)",
                "Resend email", "Supabase", "Logins and passwords",
                "Cloudflare Workers", "Git and GitHub"]
        }
    ];

    var groups = [
        {
            name: "Build", skills: ["Python", "Flask",
                "JavaScript", "HTML and CSS", "SVG graphics", "Installable web app (PWA)"]
        },
        {
            name: "Data", skills: ["PostgreSQL", "SQLAlchemy",
                "Neon Postgres", "Supabase"]
        },
        {
            name: "AI", skills: ["Claude API", "Agentic tool use",
                "Multimodal AI", "RAG", "LangChain", "ChromaDB",
                "OpenAI embeddings", "Serper API", "BeautifulSoup"]
        },
        {
            name: "Safe for users", skills: ["Logins and passwords",
                "Email verification", "Content filter"]
        },
        {
            name: "Shop and email", skills: ["Stripe Checkout (test mode)",
                "Resend email", "Photo storage (Cloudinary)"]
        },
        {
            name: "Ship", skills: ["AWS EC2", "Nginx", "Linux (Ubuntu)",
                "HTTPS (Certbot)", "Render", "Cloudflare Workers",
                "Git and GitHub"]
        }
    ];

    var soon = ["LangGraph", "LangFuse", "LLM-as-judge evals", "pgvector",
        "pytest and CI", "Docker", "MCP", "Whisper (speech to text)"];
    var other = ["SQL", "SQLite", "Jinja2", "REST APIs",
        "Prompt design", "Gunicorn", "ReportLab (PDF export)", "Pillow"];

    var groupsEl = document.getElementById("skill-groups");
    var soonEl = document.getElementById("soon");
    var otherEl = document.getElementById("other");
    var textEl = document.getElementById("proof-text");
    var linksEl = document.getElementById("proof-links");
    var cards = Array.prototype.slice.call
        (document.querySelectorAll("#work [data-project]"));

    if (!groupsEl || !soonEl || !otherEl || !textEl || !linksEl) {
        return;
    }

    var current = "";
    var lastButton = null;
    var buttons = [];

    // Show the projects that use the chosen skill, and filter the Work cards to match
    function update() {
        var using = projects.filter(function (project) {
            return project.skills.indexOf(current) > -1;
        });

        buttons.forEach(function (button) {
            button.setAttribute("aria-pressed",
                button.getAttribute("data-skill") === current ? "true" : "false");
        });

        cards.forEach(function (card) {
            var id = card.getAttribute("data-project");

            card.hidden = current !== "" && !using.some(function (project) {
                return project.id === id;
            });
        });

        linksEl.textContent = "";


        if (current === "") {
            textEl.textContent =
                "👆 Tap a skill to see the projects that use it. Tap it again to show all.";
            return;
        }

        textEl.textContent = using.length === 0 ? "No project here uses "
            + current + " yet." : current + " is used in:";

        using.forEach(function (project) {
            var item = document.createElement("li");
            var link = document.createElement("a");

            link.href = project.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = project.name;
            link.setAttribute("aria-label", project.name + " (opens in a new tab)");
            item.appendChild(link);
            linksEl.appendChild(item);
        });
    }

    function addGroup(group) {
        var wrap = document.createElement("div");
        var heading = document.createElement("h3");
        var list = document.createElement("ul");

        wrap.className = "group";
        heading.textContent = group.name;
        list.className = "skill-list";

        group.skills.forEach(function (name) {
            var item = document.createElement("li");
            var button = document.createElement("button");

            button.type = "button";
            button.className = "skill";
            button.setAttribute("aria-pressed", "false");
            button.setAttribute("data-skill", name);
            button.textContent = name;
            button.addEventListener("click", function () {
                current = current === name ? "" : name;
                lastButton = button;
                update();
            });
            item.appendChild(button);
            list.appendChild(item);
            buttons.push(button);
        });

        wrap.appendChild(heading);
        wrap.appendChild(list);
        groupsEl.appendChild(wrap);
    }

    function addPills(names, target) {
        names.forEach(function (name) {
            var item = document.createElement("li");

            item.className = "soon";
            item.textContent = name;
            target.appendChild(item);
        });
    }

    groups.forEach(addGroup);
    addPills(soon, soonEl);
    addPills(other, otherEl);


    update();
}());