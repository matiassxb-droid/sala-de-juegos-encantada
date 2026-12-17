/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   PIXEL ENGINE 2.0 — HD EDITION
========================================== */

const PixelEngine = (() => {

    /* ======================================
       MATEMÁTICAS
    ====================================== */

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function random(min = 0, max = 1) {
        return min + Math.random() * (max - min);
    }

    function randomInt(min, max) {
        return Math.floor(random(min, max + 1));
    }

    function seededRandom(seed = 1) {

        let state = seed >>> 0;

        return function () {

            state = (
                Math.imul(1664525, state) + 1013904223
            ) >>> 0;

            return state / 4294967296;

        };

    }

    /* ======================================
       COLORES
    ====================================== */

    function hexToRGB(hex) {

        hex = hex.replace("#", "");

        if (hex.length === 3) {
            hex = hex.split("").map(c => c + c).join("");
        }

        const value = parseInt(hex, 16);

        return {
            r: (value >> 16) & 255,
            g: (value >> 8) & 255,
            b: value & 255
        };

    }

    function rgbToHex(r, g, b) {

        return "#" + [r, g, b].map(value => {

            return Math.round(
                clamp(value, 0, 255)
            ).toString(16).padStart(2, "0");

        }).join("");

    }

    function mix(colorA, colorB, amount = .5) {

        const a = hexToRGB(colorA);
        const b = hexToRGB(colorB);

        amount = clamp(amount, 0, 1);

        return rgbToHex(
            lerp(a.r, b.r, amount),
            lerp(a.g, b.g, amount),
            lerp(a.b, b.b, amount)
        );

    }

    function shade(color, amount = 0) {

        return mix(
            color,
            amount >= 0 ? "#FFFFFF" : "#000000",
            Math.abs(amount)
        );

    }

    /* ======================================
       CREAR MOTOR GRÁFICO
    ====================================== */

    function create(width, height, options = {}) {

        const canvas = document.createElement("canvas");

        const resolution = Math.max(
            1,
            Math.round(options.resolution || 1)
        );

        canvas.width = width * resolution;
        canvas.height = height * resolution;

        const ctx = canvas.getContext("2d");

        ctx.setTransform(
            resolution, 0,
            0, resolution,
            0, 0
        );

        ctx.imageSmoothingEnabled = false;

        canvas.style.imageRendering = "pixelated";

        /* ==================================
           PÍXELES Y RECTÁNGULOS
        ================================== */

        function pixel(x, y, color) {

            ctx.fillStyle = color;

            ctx.fillRect(
                Math.round(x),
                Math.round(y),
                1, 1
            );

        }

        function rect(x, y, w, h, color) {

            if (w <= 0 || h <= 0) return;

            ctx.fillStyle = color;

            ctx.fillRect(
                Math.round(x),
                Math.round(y),
                Math.round(w),
                Math.round(h)
            );

        }

        /* ==================================
           LÍNEAS PIXEL ART
        ================================== */

        function line(x1, y1, x2, y2, color, thickness = 1) {

            x1 = Math.round(x1);
            y1 = Math.round(y1);
            x2 = Math.round(x2);
            y2 = Math.round(y2);

            const dx = Math.abs(x2 - x1);
            const dy = -Math.abs(y2 - y1);

            const sx = x1 < x2 ? 1 : -1;
            const sy = y1 < y2 ? 1 : -1;

            let error = dx + dy;

            const offset = Math.floor(thickness / 2);

            while (true) {

                rect(
                    x1 - offset,
                    y1 - offset,
                    thickness,
                    thickness,
                    color
                );

                if (x1 === x2 && y1 === y2) break;

                const e2 = 2 * error;

                if (e2 >= dy) {
                    error += dy;
                    x1 += sx;
                }

                if (e2 <= dx) {
                    error += dx;
                    y1 += sy;
                }

            }

        }

        /* ==================================
           ELIPSES Y CÍRCULOS
        ================================== */

        function ellipse(cx, cy, rx, ry, color) {

            cx = Math.round(cx);
            cy = Math.round(cy);

            rx = Math.round(rx);
            ry = Math.round(ry);

            if (rx < 0 || ry < 0) return;

            if (ry === 0) {
                rect(cx - rx, cy, rx * 2 + 1, 1, color);
                return;
            }

            for (let y = -ry; y <= ry; y++) {

                const ratio = y / ry;

                const x = Math.floor(
                    rx * Math.sqrt(
                        Math.max(0, 1 - ratio * ratio)
                    )
                );

                rect(
                    cx - x,
                    cy + y,
                    x * 2 + 1,
                    1,
                    color
                );

            }

        }

        function circle(x, y, radius, color) {

            ellipse(x, y, radius, radius, color);

        }

        function outlinedEllipse(
            x, y, rx, ry,
            fill, outline,
            thickness = 1
        ) {

            ellipse(x, y, rx, ry, outline);

            ellipse(
                x, y,
                Math.max(0, rx - thickness),
                Math.max(0, ry - thickness),
                fill
            );

        }

        /* ==================================
           POLÍGONOS
        ================================== */

        function polygon(points, color) {

            if (!points || points.length < 3) return;

            const minY = Math.ceil(
                Math.min(...points.map(p => p[1]))
            );

            const maxY = Math.floor(
                Math.max(...points.map(p => p[1]))
            );

            for (let y = minY; y <= maxY; y++) {

                const intersections = [];

                for (let i = 0; i < points.length; i++) {

                    const a = points[i];

                    const b = points[
                        (i + 1) % points.length
                    ];

                    if (
                        (a[1] <= y && b[1] > y) ||
                        (b[1] <= y && a[1] > y)
                    ) {

                        intersections.push(

                            a[0] +

                            (y - a[1]) *

                            (b[0] - a[0]) /

                            (b[1] - a[1])

                        );

                    }

                }

                intersections.sort((a, b) => a - b);

                for (
                    let i = 0;
                    i + 1 < intersections.length;
                    i += 2
                ) {

                    const left = Math.ceil(intersections[i]);

                    const right = Math.floor(
                        intersections[i + 1]
                    );

                    rect(
                        left, y,
                        right - left + 1,
                        1,
                        color
                    );

                }

            }

        }

        /* ==================================
           RECTÁNGULOS REDONDEADOS
        ================================== */

        function roundedRect(x, y, w, h, radius, color) {

            w = Math.round(w);
            h = Math.round(h);

            if (w <= 0 || h <= 0) return;

            radius = Math.floor(
                Math.min(radius, w / 2, h / 2)
            );

            if (radius <= 0) {

                rect(x, y, w, h, color);

                return;

            }

            for (let row = 0; row < h; row++) {

                let inset = 0;

                if (row < radius) {

                    const dy = radius - row - .5;

                    inset = Math.ceil(

                        radius -

                        Math.sqrt(
                            Math.max(
                                0,
                                radius * radius - dy * dy
                            )
                        )

                    );

                } else if (row >= h - radius) {

                    const dy = row - (h - radius) + .5;

                    inset = Math.ceil(

                        radius -

                        Math.sqrt(
                            Math.max(
                                0,
                                radius * radius - dy * dy
                            )
                        )

                    );

                }

                rect(
                    x + inset,
                    y + row,
                    w - inset * 2,
                    1,
                    color
                );

            }

        }

        /* ==================================
           TEXTURAS
        ================================== */

        function texture(
            x, y, w, h,
            colors,
            density = .15,
            seed = 1
        ) {

            const rng = seededRandom(seed);

            const palette = Array.isArray(colors)
                ? colors
                : [colors];

            const count = Math.floor(w * h * density);

            for (let i = 0; i < count; i++) {

                const px = x + Math.floor(rng() * w);

                const py = y + Math.floor(rng() * h);

                const color = palette[
                    Math.floor(rng() * palette.length)
                ];

                pixel(px, py, color);

            }

        }

        /* ==================================
           DITHERING
        ================================== */

        function dither(x, y, w, h, colorA, colorB) {

            rect(x, y, w, h, colorA);

            for (let row = 0; row < h; row++) {

                for (let col = 0; col < w; col++) {

                    if ((row + col) % 2 === 0) {

                        pixel(
                            x + col,
                            y + row,
                            colorB
                        );

                    }

                }

            }

        }

        /* ==================================
           DEGRADADOS
        ================================== */

        function gradient(
            x, y, w, h,
            colorA, colorB,
            direction = "vertical"
        ) {

            const horizontal =
                direction === "horizontal";

            const steps = Math.max(
                1,
                Math.round(horizontal ? w : h)
            );

            for (let i = 0; i < steps; i++) {

                const color = mix(

                    colorA,

                    colorB,

                    i / Math.max(1, steps - 1)

                );

                if (horizontal) {

                    rect(x + i, y, 1, h, color);

                } else {

                    rect(x, y + i, w, 1, color);

                }

            }

        }

        /* ==================================
           LADRILLOS
        ================================== */

        function bricks(
            x, y, w, h,
            base = "#D9C5AB",
            brickWidth = 12,
            brickHeight = 6,
            seed = 1
        ) {

            const rng = seededRandom(seed);

            brickWidth = Math.max(3, brickWidth);
            brickHeight = Math.max(3, brickHeight);

            rect(x, y, w, h, shade(base, -.22));

            for (
                let row = 0;
                row < h;
                row += brickHeight
            ) {

                const offset =

                    Math.floor(row / brickHeight) % 2

                        ? -Math.floor(brickWidth / 2)

                        : 0;

                for (
                    let col = offset;
                    col < w;
                    col += brickWidth
                ) {

                    const left = Math.max(0, col);

                    const right = Math.min(
                        w,
                        col + brickWidth - 1
                    );

                    const bw = right - left;

                    const bh = Math.min(
                        brickHeight - 1,
                        h - row
                    );

                    if (bw <= 0 || bh <= 0) continue;

                    const color = shade(
                        base,
                        rng() * .14 - .07
                    );

                    rect(
                        x + left,
                        y + row,
                        bw, bh,
                        color
                    );

                    rect(
                        x + left,
                        y + row,
                        bw, 1,
                        shade(color, .18)
                    );

                }

            }

        }

        /* ==================================
           MADERA
        ================================== */

        function wood(
            x, y, w, h,
            base = "#88634F",
            seed = 1
        ) {

            rect(x, y, w, h, base);

            const rng = seededRandom(seed);

            for (let i = 0; i < w; i += 7) {

                rect(
                    x + i, y,
                    1, h,
                    shade(base, -.25)
                );

                if (i + 1 < w) {

                    rect(
                        x + i + 1, y,
                        1, h,
                        shade(base, .2)
                    );

                }

            }

            for (let i = 0; i < w * h / 25; i++) {

                const px = x + Math.floor(rng() * w);

                const py = y + Math.floor(rng() * h);

                rect(
                    px, py,
                    1,
                    Math.min(
                        2 + Math.floor(rng() * 6),
                        y + h - py
                    ),
                    shade(base, -.1)
                );

            }

        }

        /* ==================================
           TEJAS
        ================================== */

        function roofTiles(
            x, y, w, h,
            base = "#591D35",
            seed = 1
        ) {

            const rng = seededRandom(seed);

            rect(x, y, w, h, shade(base, -.2));

            for (let row = 0; row < h; row += 6) {

                const offset = row % 12 === 0 ? 0 : -5;

                for (
                    let col = offset;
                    col < w;
                    col += 10
                ) {

                    const left = Math.max(0, col);

                    const right = Math.min(w, col + 9);

                    const tw = right - left;

                    const th = Math.min(5, h - row);

                    if (tw <= 0 || th <= 0) continue;

                    const color = shade(
                        base,
                        rng() * .15 - .05
                    );

                    roundedRect(
                        x + left,
                        y + row,
                        tw, th,
                        1,
                        color
                    );

                    rect(
                        x + left,
                        y + row,
                        tw, 1,
                        shade(color, .2)
                    );

                }

            }

        }

        /* ==================================
           SOMBRAS
        ================================== */

        function shadow(
            x, y, rx, ry,
            color = "#49302B",
            opacity = .2
        ) {

            ctx.save();

            ctx.globalAlpha = clamp(opacity, 0, 1);

            ellipse(x, y, rx, ry, color);

            ctx.restore();

        }

        /* ==================================
           DESTELLOS
        ================================== */

        function sparkle(x, y, size = 3, color = "#FFF4E5") {

            line(
                x - size, y,
                x + size, y,
                color
            );

            line(
                x, y - size,
                x, y + size,
                color
            );

            pixel(x, y, "#FFFFFF");

        }

        /* ==================================
           CORAZONES
        ================================== */

        function heart(x, y, size = 1, color = "#C18D9A") {

            const pattern = [

                "0110110",
                "1111111",
                "1111111",
                "0111110",
                "0011100",
                "0001000"

            ];

            size = Math.max(1, Math.round(size));

            pattern.forEach((row, ry) => {

                [...row].forEach((value, rx) => {

                    if (value === "1") {

                        rect(

                            x + (rx - 3) * size,

                            y + (ry - 2) * size,

                            size,

                            size,

                            color

                        );

                    }

                });

            });

        }

        /* ==================================
           FLORES Y HOJAS
        ================================== */

        function flower(
            x, y,
            color = "#DFB4BB",
            center = "#B49A68",
            size = 2
        ) {

            circle(x - size, y, size, color);
            circle(x + size, y, size, color);
            circle(x, y - size, size, color);
            circle(x, y + size, size, color);

            circle(
                x, y,
                Math.max(1, size - 1),
                center
            );

        }

        function leaf(
            x, y,
            color = "#788064",
            size = 3
        ) {

            ellipse(x, y, size, 2, color);

            line(
                x - size + 1, y,
                x + size - 1, y,
                shade(color, -.2)
            );

        }

        function bush(
            x, y,
            rx = 12,
            ry = 8,
            color = "#788064"
        ) {

            ellipse(
                x, y,
                rx, ry,
                shade(color, -.25)
            );

            ellipse(
                x - 3, y - 3,
                Math.max(1, rx - 2),
                Math.max(1, ry - 2),
                color
            );

            ellipse(
                x - 5, y - 5,
                Math.max(1, rx - 5),
                Math.max(1, ry - 4),
                shade(color, .15)
            );

        }

        /* ==================================
           NUEVAS HERRAMIENTAS HD
        ================================== */

        function finePixel(x, y, color) {

            const unit = 1 / resolution;

            ctx.fillStyle = color;

            ctx.fillRect(
                Math.round(x * resolution) / resolution,
                Math.round(y * resolution) / resolution,
                unit,
                unit
            );

        }

        function fineRect(x, y, w, h, color) {

            ctx.fillStyle = color;

            ctx.fillRect(x, y, w, h);

        }

        /* ELIPSES SUAVES DE ALTA RESOLUCIÓN */

        function smoothEllipse(x, y, rx, ry, color) {

            if (rx <= 0 || ry <= 0) return;

            ctx.beginPath();

            ctx.ellipse(
                x, y,
                rx, ry,
                0,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = color;

            ctx.fill();

        }

        /* CURVAS */

        function curve(
            x1, y1,
            cx, cy,
            x2, y2,
            color,
            thickness = 1
        ) {

            ctx.save();

            ctx.beginPath();

            ctx.moveTo(x1, y1);

            ctx.quadraticCurveTo(
                cx, cy,
                x2, y2
            );

            ctx.strokeStyle = color;

            ctx.lineWidth = thickness;

            ctx.lineCap = "round";

            ctx.stroke();

            ctx.restore();

        }

        /* SOMBRAS SUAVES */

        function softShadow(
            x, y, rx, ry,
            color = "#49302B",
            opacity = .22
        ) {

            if (rx <= 0 || ry <= 0) return;

            ctx.save();

            ctx.translate(x, y);

            ctx.scale(rx, ry);

            const light = ctx.createRadialGradient(
                0, 0, 0,
                0, 0, 1
            );

            const rgb = hexToRGB(color);

            light.addColorStop(
                0,
                `rgba(${rgb.r},${rgb.g},${rgb.b},${opacity})`
            );

            light.addColorStop(
                .55,
                `rgba(${rgb.r},${rgb.g},${rgb.b},${opacity * .65})`
            );

            light.addColorStop(
                1,
                `rgba(${rgb.r},${rgb.g},${rgb.b},0)`
            );

            ctx.fillStyle = light;

            ctx.fillRect(-1, -1, 2, 2);

            ctx.restore();

        }

        /* ILUMINACIÓN AMBIENTAL */

        function glow(
            x, y, radius,
            color = "#F5D99C",
            opacity = .4
        ) {

            if (radius <= 0) return;

            const rgb = hexToRGB(color);

            const light = ctx.createRadialGradient(
                x, y, 0,
                x, y, radius
            );

            light.addColorStop(
                0,
                `rgba(${rgb.r},${rgb.g},${rgb.b},${opacity})`
            );

            light.addColorStop(
                .45,
                `rgba(${rgb.r},${rgb.g},${rgb.b},${opacity * .4})`
            );

            light.addColorStop(
                1,
                `rgba(${rgb.r},${rgb.g},${rgb.b},0)`
            );

            ctx.save();

            ctx.fillStyle = light;

            ctx.fillRect(
                x - radius,
                y - radius,
                radius * 2,
                radius * 2
            );

            ctx.restore();

        }

        /* TEXTURAS FINAS HD */

        function fineTexture(
            x, y, w, h,
            colors,
            density = .1,
            seed = 1
        ) {

            const rng = seededRandom(seed);

            const palette = Array.isArray(colors)
                ? colors
                : [colors];

            const count = Math.floor(
                w * h * density * resolution * resolution
            );

            for (let i = 0; i < count; i++) {

                finePixel(

                    x + rng() * w,

                    y + rng() * h,

                    palette[
                        Math.floor(rng() * palette.length)
                    ]

                );

            }

        }

        /* CAPAS GRÁFICAS */

        function createLayer() {

            return create(
                width,
                height,
                { resolution }
            );

        }

        function drawLayer(layer, x = 0, y = 0) {

            ctx.drawImage(
                layer.canvas,
                x, y,
                layer.width,
                layer.height
            );

        }

        /* ==================================
           LIMPIAR ESCENARIO
        ================================== */

        function clear(color = null) {

            ctx.clearRect(0, 0, width, height);

            if (color) {

                rect(0, 0, width, height, color);

            }

        }

        /* ==================================
           INSERTAR CANVAS
        ================================== */

        function mount(target) {

            const element = typeof target === "string"

                ? document.getElementById(target)

                : target;

            if (!element) return false;

            element.appendChild(canvas);

            return true;

        }

        function toImage() {

            const image = new Image();

            image.src = canvas.toDataURL("image/png");

            return image;

        }

        /* ==================================
           FUNCIONES PÚBLICAS
        ================================== */

        return {

            canvas,
            ctx,

            width,
            height,
            resolution,

            pixel,
            rect,
            line,
            ellipse,
            circle,
            outlinedEllipse,
            polygon,
            roundedRect,

            texture,
            dither,
            gradient,
            bricks,
            wood,
            roofTiles,

            shadow,
            sparkle,
            heart,
            flower,
            leaf,
            bush,

            finePixel,
            fineRect,
            smoothEllipse,
            curve,
            softShadow,
            glow,
            fineTexture,

            createLayer,
            drawLayer,

            clear,
            mount,
            toImage

        };

    }

    /* ======================================
       MOTOR DE ANIMACIONES
    ====================================== */

    function animate(callback) {

        let running = true;

        let previous = null;

        let frameId;

        function frame(timestamp) {

            if (!running) return;

            const time = timestamp / 1000;

            const delta = previous === null

                ? 0

                : Math.min(time - previous, .05);

            previous = time;

            callback({
                time,
                delta
            });

            if (running) {

                frameId = requestAnimationFrame(frame);

            }

        }

        frameId = requestAnimationFrame(frame);

        return function stop() {

            running = false;

            cancelAnimationFrame(frameId);

        };

    }

    return {

        create,
        animate,

        clamp,
        lerp,
        random,
        randomInt,
        seededRandom,

        hexToRGB,
        rgbToHex,
        shade,
        mix

    };

})();