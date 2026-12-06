/* portrait.js: pixelated portrait that turns sharp around the pointer. */
(function () {
    "use strict";

    var photo = document.getElementById("portrait-photo");
    var canvas = document.getElementById("portrait-canvas");
    var toggle = document.getElementById("pixel-toggle");

    if (!photo || !canvas || !toggle) {
        return;
    }
    // Constants for the size of the canvas, the number of blocks in the pixelated version, and the radius of the sharp area around the pointer.
    var SIZE = 640;
    var BLOCKS = 48;
    var RADIUS = 110;

    var ctx = canvas.getContext("2d");
    var small = document.createElement("canvas");
    small.width = BLOCKS;
    small.height = BLOCKS;
    var smallCtx = small.getContext("2d");

    function drawPixelated(x, y) {
        smallCtx.drawImage(photo, 0, 0, BLOCKS, BLOCKS);
        ctx.clearRect(0, 0, SIZE, SIZE);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, SIZE, SIZE);

        if (x !== undefined) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(x, y, RADIUS, 0, Math.PI * 2);
            ctx.clip();
            ctx.imageSmoothingEnabled = true;
            ctx.drawImage(photo, 0, 0, SIZE, SIZE);
            ctx.restore();
        }
    }

    function pointerToCanvas(event) {
        var rect = canvas.getBoundingClientRect();
        var scale = SIZE / rect.width;
        return {
            x: (event.clientX - rect.left) * scale,
            y: (event.clientY - rect.top) * scale
        };
    }

    function showPixels(on) {
        canvas.hidden = !on;
        photo.hidden = on;
        toggle.setAttribute("aria-pressed", on ? "false" : "true");
        if (on) {
            drawPixelated();
        }
    }
    // Show the pixelated version when the pointer moves over the canvas, and show the sharp version when it leaves.
    canvas.addEventListener("pointermove", function (event) {
        var p = pointerToCanvas(event);
        drawPixelated(p.x, p.y);
    });

    canvas.addEventListener("pointerleave", function () {
        drawPixelated();
    });

    canvas.addEventListener("pointercancel", function () {
        drawPixelated();
    });

    toggle.addEventListener("click", function () {
        showPixels(toggle.getAttribute("aria-pressed") === "true");
    });

    function start() {
        showPixels(true);
    }

    if (photo.complete && photo.naturalWidth) {
        start();
    } else {
        photo.addEventListener("load", start);
    }
}());