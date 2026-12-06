/* portrait.js: pixel effect for the hero portrait.
   The photo starts as big pixel blocks. The visitor can switch to the clear photo.
   If JavaScript fails, the sharp photo in the HTML stays visible. */

(function () {
    "use strict";

    var photo = document.getElementById("portrait-photo");
    var canvas = document.getElementById("portrait-canvas");
    var toggle = document.getElementById("pixel-toggle");

    /* Stop quietly if a part is missing or the browser has no canvas support */
    if (!photo || !canvas || !toggle || !canvas.getContext) {
        return;
    }

    var ctx = canvas.getContext("2d");
    var SIZE = 640;          /* canvas is 640 x 640 pixels inside */
    var BLOCKS = 48;         /* the picture is built from 48 x 48 big blocks */

    /* Draw the photo as big square blocks */
    function drawPixelated() {
        var small = document.createElement("canvas");
        small.width = BLOCKS;
        small.height = BLOCKS;
        small.getContext("2d").drawImage(photo, 0, 0, BLOCKS, BLOCKS);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, SIZE, SIZE);
        ctx.drawImage(small, 0, 0, BLOCKS, BLOCKS, 0, 0, SIZE, SIZE);
    }

    /* Pixel mode is the default look. The button switches to the clear photo.
       aria-pressed is "true" while the clear photo is showing. */
    function showPixels(on) {
        canvas.hidden = !on;
        photo.hidden = on;
        toggle.setAttribute("aria-pressed", on ? "false" : "true");
        if (on) {
            drawPixelated();
        }
    }

    toggle.addEventListener("click", function () {
        showPixels(toggle.getAttribute("aria-pressed") === "true");
    });

    /* Start in pixel mode once the photo has loaded */
    function start() {
        showPixels(true);
    }

    if (photo.complete && photo.naturalWidth) {
        start();
    } else {
        photo.addEventListener("load", start);
    }
}());