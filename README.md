# skc.builds portfolio

My portfolio website for Diploma Project 1, Level 5 Diploma in Web Application Development at New City College (Unit 1).

- Live site: https://skcbuilds.uk
- Backup copy (GitHub Pages): https://sangima-chowdhury.github.io/skcbuilds-portfolio/
- Code: https://github.com/Sangima-Chowdhury/skcbuilds-portfolio

## Purpose

This site shows who I am and what I have built. It has my four main personal projects with real demo videos, my CV, and a way to contact me. It is written for employers and for small local businesses who need a website or a simple AI tool.

## Who the site is for

1. **Small business owners.** They want a website, or an app or AI helper that makes their busy day easier, such as handling finances or staff shifts. They need to see real examples of my work and know how to contact me.
2. **Employers and recruiters.** This includes large tech companies. They want to see my skills, my projects working properly, and my CV, quickly.
3. **Collaborators and brands.** They want to see what I build and how I work, so they can decide whether to work with me.
4. **Search visitors.** I also want people to find me through search engines. This site is the base for a later SEO project of mine.

## What the site must do (functional requirements)

- Show my skills through different kinds of projects and technologies, with a real demo video for each one.
- Be fun and memorable, so people remember the site and want to work with me. It has a "Try it" section where shop owners can see in a fun way what their website could look like, interactive games, and a pixel portrait that sharpens near the pointer.
- Let visitors download my CV.
- Let visitors contact me by email, and link to my GitHub, LinkedIn and Instagram.
- Let visitors choose a light or dark theme.

## How well it must work (non-functional requirements)

- **Mobile first.** It must work well on a phone before a desktop.
- **Accessible.** Images have alt text, videos have captions, colours are readable, and the pixel portrait and games can be used with the keyboard.
- **User in control.** Videos and voice never play on their own. They load only when someone presses play.
- **Fast.** The videos are compressed and are not loaded until needed.
- **Safe.** Links to other sites open in a new tab without passing on information about my site.
- **Professional but fun.** It must look professional to employers and still feel playful.

## Design decisions and why

**Research.** I looked at many portfolio websites for ideas, then chose to make mine my own. I wanted a futuristic and feminine look because that is how I see myself and my work. I wanted to show how passionate I am about my tech career by showcasing my work on the website.

**It is me.** I like pixels, so the portrait is pixelated and sharpens near the pointer. I like games, so the site has games (Spot the bug, Logic Climb and Real or fake?). Everything on the site is something I enjoy and something I have built. The aim is that someone sees it once, remembers it, and wants to work with me.

**Light theme first.** The light theme is the default because it looks clean and professional to employers. The dark theme has a pink glow for people who prefer it, and it remembers their choice.

**How I designed it.** I tried drawing wireframes in Balsamiq, but I design better by building. I made the design in the browser and changed it many times until it felt right. The git history shows the changes. I am very particular about details and keep changing them until it is exactly what I wanted.

## Features and page areas

The site is one long page with sections. Each section is a page area, reached from the "jump to" menu at the top.

| Page area | What it shows |
| --- | --- |
| Intro | Who I am, my skills, and my pixel portrait with a "Clear photo" button |
| Try it | A phone mock-up where a shop owner picks a shop type and colour, plus template owner dashboards with made-up data |
| How I build | An interactive diagram of WithMe where parts can be "broken" to show how each is protected |
| Real or fake? | A game about judging made-up online messages |
| Skills | Tappable skills that show the project that proves each one |
| Work | Four projects (WithMe, RoleRadar, Mizan, BangLense), each with a demo video and a case study |
| Play | Spot the bug and Logic Climb games |
| About | Who I am and how I work |
| Audio intro | A voice message from me, with a transcript |
| CV and Contact | CV download, email, GitHub, LinkedIn and Instagram |

**Media.** All four demo videos are real recordings of the live apps, sped up, with captions. The audio has a transcript. Nothing plays until the visitor presses play.

**Shop owner dashboards.** The dashboards in "Try it" are templates with made-up data. The real dashboards are private. The site only links to the shops' public websites.

## Testing

### Validators

| Check | Tool | Result |
| --- | --- | --- |
| HTML | W3C Markup Validator | No errors or warnings. Screenshot: `screenshots/html-validation.png` |
| CSS | W3C CSS Validator (Jigsaw) | No errors. 12 warnings, all expected: the `system-ui` font, CSS variables that the validator cannot check, and a few same-colour hover styles. Screenshot: `screenshots/css-validation.png` |

### JavaScript (JSLint)

I checked all 12 JavaScript files with JSLint (browser option on). Only `theme-init.js` has no warnings (screenshot: `screenshots/jslint-theme-init.png`). The other files have style warnings only, such as long lines, the order of object properties and how conditional expressions are written. None of them are bugs, and I tested each feature by hand. I fixed some warnings, but I did not rewrite all of my files to JSLint's style.

### Design sketches

I drew my first layouts by hand. I am not confident at drawing, so for one of them I asked ChatGPT to make a more polished version of my own drawing. I then built the page in the browser and kept changing it.

**Deciding the colour.** This picture combines generated and hand-drawn parts. I used it to decide on my colour.

![Colour decision board, generated and hand-drawn parts combined](documents/design/colour-decision-board.png)

**Hero (top of the page), hand-drawn.** My notes ask whether there are too many buttons, and show where the pixels "come off" the portrait.

![Hand-drawn sketch of the hero](documents/design/sketch-hero.png)

**Try it, hand-drawn.** The "Tap your shop. See your website." section, with the "run a promo" and "sold out" switches.

![Hand-drawn sketch of the Try it section](documents/design/sketch-try-it.png)

**Work, hand-drawn.** The four project cards, with a note to speed up the video and a question about stacking on mobile.

![Hand-drawn sketch of the Work section](documents/design/sketch-work.png)

**First hello, polished by ChatGPT.** I gave ChatGPT my hand-drawn hero sketch and it made this more polished version, so I could see the idea more clearly. I built the page myself and changed it many times.

![Polished first-page sketch made by ChatGPT from my hand-drawn hero](documents/design/sketch-first-hello-chatgpt.png)

### Manual testing

I tested all the way through development, not only at the end. After each small change I followed the same routine:

1. Check the change locally in VS Code Live Server.
2. Commit and push.
3. Check the same thing on the deployed GitHub Pages site (https://sangima-chowdhury.github.io/skcbuilds-portfolio/), to make sure it matches what I saw locally.

At the end I also tested the final version on my own server (https://skcbuilds.uk), and checked that it matches the development version. I used Safari and Chrome on my MacBook, and Safari on my iPhone. I wrote Pass or Fail for each test. Any Fail is explained in the Bugs section.

| # | What I tested | What should happen | Local (Mac) | GitHub Pages (Mac) | GitHub Pages (iPhone) | skcbuilds.uk (Mac) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Open the site | The page loads with the light theme | | | | |
| 2 | Press "Dark mode" | The page goes dark and the button changes | | | | |
| 3 | Reload the page after choosing dark | The page stays dark | | | | |
| 4 | "jump to" menu | Each item scrolls to the right section | | | | |
| 5 | Pixel portrait | Pixels sharpen near the pointer or finger; "Clear photo" shows the full photo | | | | |
| 6 | Pixel portrait with the keyboard | Arrow keys move the sharp area; Escape hides it | | | | |
| 7 | Try it: pick a shop and a colour | The example shop changes | | | | |
| 8 | Owner dashboard buttons | The dashboard templates change when I press the buttons | | | | |
| 9 | "Break it" in How I build | The part shows how it is protected | | | | |
| 10 | Real or fake? | I can answer, see a result and play again | | | | |
| 11 | Each project video | It does not play on its own; it plays when I press play; captions show | | | | |
| 12 | Audio intro | It does not play on its own; the transcript opens | | | | |
| 13 | Spot the bug and Logic Climb | I can play a full round | | | | |
| 14 | Download my CV | A PDF downloads and opens | | | | |
| 15 | Email me and social links | Email opens a message; the other links open in a new tab | | | | |
| 16 | Layout on a narrow phone | Nothing runs off the screen or overlaps | | | | |

## User stories

**Small business owners**

1. As a small business owner, I want to pick my kind of shop and a colour and see an example website, so that I can imagine what mine could look like. *(Try it section)*
2. As a small business owner, I want to see that I would control my own website, such as running a promo or marking something as sold out, so that I don't have to pay a developer for every small change. *(Owner dashboard templates in Try it)*
3. As a small business owner, I want to see real shops I have worked with and an easy way to contact the developer, so that I feel safe asking for help. *(Owner dashboard templates, Work with me)*

**Employers and recruiters**

4. As a recruiter, I want to see her skills with a project that proves each one, so that I can check them quickly. *(Skills section)*
5. As an employer, I want to watch a demo video and read a short case study for each project, so that I can judge the quality of her work without installing anything. *(Work section)*
6. As an employer, I want to download her CV, so that I can keep it and share it with my team. *(CV section)*

**Collaborators and brands**

7. As a collaborator, I want to see who she is and how she thinks, through the About section, the games and a short voice message, so that I remember her and want to work together. *(About, Play and Hear my intro sections)*

**Every visitor**

8. As a visitor, I want to choose a light or dark theme and decide when videos and audio play, so that I am comfortable using the site. *(Dark mode button, media controls)*