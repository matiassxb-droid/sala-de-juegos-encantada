/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   MARIPOSAS
   INTERACTIVE GARDEN & MEMORY GAME
========================================== */

const ButterflyGarden = (() => {

    const C = {

        cream: "#f1e3ce",
        ivory: "#fff4e5",
        beige: "#d9c5ab",
        gold: "#b49a68",
        lightGold: "#e4cea0",
        darkGold: "#826b43",

        rose: "#c18d9a",
        pink: "#dfb4bb",
        lightPink: "#efd2d5",
        burgundy: "#591d35",
        wine: "#81445a",

        chocolate: "#49302b",
        brown: "#9c6d59",
        wood: "#88634f",

        olive: "#788064",
        lightOlive: "#a3aa83",
        darkOlive: "#505a43",

        grass: "#919b73",
        grassLight: "#b0b68b",

        lavender: "#92809f",
        lightLavender: "#c5b5cf",

        water: "#8faeaa",
        waterLight: "#c5d9cc",

        sky: "#e8dcd5"

    };

    let root = null;
    let content = null;
    let exitCallback = null;

    let difficulty = "easy";
    let mode = "cooperative";

    let bunnies = {};
    let originalCharacters = {};

    let animations = [];
    let listeners = [];

    let timer = null;
    let victoryPanel = null;

    let cardElements = new Map();
    let playerElements = {};

    let gameUI = {};


    /* ======================================
       CREAR ELEMENTOS HTML
    ====================================== */

    function element(tag, className, text) {

        const node = document.createElement(tag);

        if (className) {

            node.className = className;

        }

        if (text !== undefined) {

            node.textContent = text;

        }

        return node;

    }

    function button(className, text, action) {

        const node = element(

            "button",

            className,

            text

        );

        node.type = "button";

        node.addEventListener("click", action);

        return node;

    }


    /* ======================================
       HERRAMIENTAS DE DIBUJO
    ====================================== */

    function rect(g, x, y, w, h, color) {

        g.rect(

            Math.round(x),

            Math.round(y),

            Math.max(1, Math.round(w)),

            Math.max(1, Math.round(h)),

            color

        );

    }

    function ellipse(g, x, y, rx, ry, color) {

        g.ellipse(

            Math.round(x),

            Math.round(y),

            Math.max(1, Math.round(rx)),

            Math.max(1, Math.round(ry)),

            color

        );

    }

    function line(g, x1, y1, x2, y2, color) {

        g.line(

            Math.round(x1),

            Math.round(y1),

            Math.round(x2),

            Math.round(y2),

            color

        );

    }

    function polygon(g, points, color) {

        g.polygon(

            points.map(([x, y]) => [

                Math.round(x),

                Math.round(y)

            ]),

            color

        );

    }


    /* ======================================
       CIELO ROMÁNTICO
    ====================================== */

    function drawSky(g) {

        for (let y = 0; y < 200; y++) {

            const color = PixelEngine.mix(

                "#dfc8ce",

                "#f6ead8",

                y / 200

            );

            rect(g, 0, y, 640, 1, color);

        }

        ellipse(g, 320, 67, 34, 34, "#f8e7bf");

        ellipse(g, 320, 67, 28, 28, "#fff0d4");

        const clouds = [

            [65, 43],

            [190, 26],

            [440, 39],

            [565, 62]

        ];

        clouds.forEach(([x, y]) => {

            ellipse(g, x, y, 40, 9, "#f1dfdc");

            ellipse(g, x - 15, y - 5, 17, 9, "#f6e8df");

            ellipse(g, x + 8, y - 7, 22, 11, "#f6e8df");

        });

        polygon(g, [

            [0, 145],

            [85, 85],

            [155, 130],

            [235, 79],

            [340, 145],

            [450, 88],

            [540, 120],

            [640, 77],

            [640, 200],

            [0, 200]

        ], "#a7ad92");

        polygon(g, [

            [0, 165],

            [90, 125],

            [190, 155],

            [280, 116],

            [390, 160],

            [490, 120],

            [640, 150],

            [640, 220],

            [0, 220]

        ], "#899779");

    }


    /* ======================================
       CÉSPED Y TEXTURA NATURAL
    ====================================== */

    function drawGround(g) {

        rect(g, 0, 181, 640, 179, C.grass);

        const random = PixelEngine.seededRandom(1875);

        for (let i = 0; i < 2200; i++) {

            const x = Math.floor(random() * 640);

            const y = 181 + Math.floor(random() * 179);

            const colors = [

                C.grassLight,

                "#83916a",

                "#9da77b",

                "#b8bb92"

            ];

            rect(

                g,

                x,

                y,

                1 + Math.floor(random() * 3),

                1,

                colors[Math.floor(random() * colors.length)]

            );

        }

        for (let i = 0; i < 160; i++) {

            const x = Math.floor(random() * 640);

            const y = 190 + Math.floor(random() * 165);

            line(g, x, y, x - 2, y - 4, C.olive);

            line(g, x, y, x + 2, y - 5, C.lightOlive);

        }

    }


    /* ======================================
       SENDERO DE PIEDRA
    ====================================== */

    function drawPath(g) {

        polygon(g, [

            [280, 180],

            [360, 180],

            [390, 235],

            [435, 285],

            [470, 360],

            [170, 360],

            [205, 285],

            [250, 235]

        ], "#77765f");

        polygon(g, [

            [285, 180],

            [355, 180],

            [385, 238],

            [428, 288],

            [460, 360],

            [180, 360],

            [212, 288],

            [255, 238]

        ], C.beige);

        const random = PixelEngine.seededRandom(42);

        for (let y = 184; y < 360; y += 10) {

            const width = 35 + (y - 184) * .58;

            for (

                let x = 320 - width;

                x < 320 + width - 8;

                x += 13

            ) {

                const offset = random() * 4;

                const colors = [

                    "#d9c5ab",

                    "#e5d5bc",

                    "#c4b49b",

                    "#eee0c8"

                ];

                rect(

                    g,

                    x + offset,

                    y,

                    10,

                    7,

                    "#aa9d85"

                );

                rect(

                    g,

                    x + offset,

                    y,

                    9,

                    6,

                    colors[Math.floor(random() * colors.length)]

                );

                rect(

                    g,

                    x + offset + 1,

                    y + 1,

                    6,

                    1,

                    C.cream

                );

            }

        }

    }


    /* ======================================
       INVERNADERO VINTAGE
    ====================================== */

    function drawGreenhouse(g) {

        /* SOMBRA */

        ellipse(g, 320, 190, 145, 14, "#737e60");

        /* BASE */

        rect(g, 207, 85, 226, 106, C.chocolate);

        rect(g, 212, 90, 216, 96, C.cream);

        /* CRISTALES */

        for (let i = 0; i < 6; i++) {

            const x = 216 + i * 35;

            rect(g, x, 95, 30, 82, "#9cae9d");

            rect(g, x + 2, 97, 26, 78, "#c3d2bf");

            polygon(g, [

                [x + 2, 99],

                [x + 15, 99],

                [x + 2, 126]

            ], "#e5e5d5");

            rect(g, x + 2, 137, 26, 38, "#8f9e7e");

            rect(g, x, 130, 30, 3, C.cream);

        }

        /* PLANTAS DETRÁS DE LOS CRISTALES */

        for (let i = 0; i < 7; i++) {

            const x = 223 + i * 31;

            ellipse(g, x, 164, 10, 13, C.darkOlive);

            ellipse(g, x - 5, 155, 6, 8, C.olive);

            ellipse(g, x + 4, 151, 7, 8, C.lightOlive);

            ellipse(g, x, 146, 4, 4, C.pink);

        }

        /* TECHO DE CRISTAL */

        polygon(g, [

            [198, 86],

            [320, 23],

            [442, 86]

        ], C.chocolate);

        polygon(g, [

            [207, 83],

            [320, 30],

            [433, 83]

        ], "#b6c7b4");

        polygon(g, [

            [216, 79],

            [320, 34],

            [320, 79]

        ], "#d5dfcf");

        for (let i = 0; i < 5; i++) {

            const x = 215 + i * 43;

            line(g, 320, 30, x, 82, C.wood);

            line(g, 321, 31, x + 1, 82, C.cream);

        }

        rect(g, 199, 82, 242, 6, C.wood);

        rect(g, 202, 82, 236, 2, C.lightGold);

        /* PILARES */

        for (let i = 0; i < 7; i++) {

            const x = 210 + i * 36;

            rect(g, x, 88, 5, 99, C.wood);

            rect(g, x + 1, 89, 2, 97, C.cream);

        }

        /* PUERTAS CENTRALES */

        rect(g, 288, 109, 64, 80, C.chocolate);

        rect(g, 292, 113, 56, 72, C.wood);

        rect(g, 296, 117, 22, 46, "#d3ded0");

        rect(g, 322, 117, 22, 46, "#b8c9b6");

        rect(g, 296, 166, 22, 15, C.beige);

        rect(g, 322, 166, 22, 15, C.beige);

        rect(g, 319, 113, 3, 72, C.chocolate);

        ellipse(g, 315, 153, 2, 2, C.gold);

        ellipse(g, 325, 153, 2, 2, C.gold);

        /* ESCALONES */

        rect(g, 282, 187, 76, 5, C.wood);

        rect(g, 276, 192, 88, 5, C.beige);

        rect(g, 270, 197, 100, 4, C.cream);

        /* CARTEL */

        rect(g, 250, 87, 140, 21, C.chocolate);

        rect(g, 252, 89, 136, 17, C.gold);

        rect(g, 254, 91, 132, 13, C.burgundy);

        g.ctx.save();

        g.ctx.font = "9px Georgia";

        g.ctx.textAlign = "center";

        g.ctx.fillStyle = C.cream;

        g.ctx.fillText(

            "El Invernadero de Mariposas",

            320,

            101

        );

        g.ctx.restore();

    }


    /* ======================================
       ROSALES
    ====================================== */

    function drawRoseBush(g, x, y, seed = 1) {

        const random = PixelEngine.seededRandom(seed);

        ellipse(g, x, y + 4, 34, 8, "#727c5c");

        ellipse(g, x, y - 12, 32, 23, C.darkOlive);

        for (let i = 0; i < 35; i++) {

            const px = x + (random() - .5) * 53;

            const py = y - random() * 34;

            ellipse(

                g,

                px,

                py,

                6 + random() * 5,

                5 + random() * 4,

                random() > .5

                    ? C.olive

                    : C.lightOlive

            );

        }

        for (let i = 0; i < 15; i++) {

            const px = x + (random() - .5) * 48;

            const py = y - 6 - random() * 29;

            ellipse(g, px, py, 5, 5, C.wine);

            ellipse(g, px - 1, py - 1, 4, 4, C.rose);

            ellipse(g, px + 1, py - 2, 3, 3, C.pink);

            rect(g, px - 1, py - 3, 2, 1, C.lightPink);

        }

    }


    /* ======================================
       LAVANDAS
    ====================================== */

    function drawLavender(g, x, y, seed = 1) {

        const random = PixelEngine.seededRandom(seed);

        ellipse(g, x, y, 19, 5, C.darkOlive);

        for (let i = 0; i < 12; i++) {

            const px = x + (random() - .5) * 32;

            const height = 15 + random() * 19;

            line(g, x, y, px, y - height, C.olive);

            for (let j = 0; j < 4; j++) {

                const py = y - height + j * 4;

                ellipse(g, px - 1, py, 3, 2, C.lavender);

                rect(g, px - 2, py - 1, 2, 1, C.lightLavender);

            }

        }

    }


    /* ======================================
       HORTENSIAS
    ====================================== */

    function drawHydrangea(g, x, y, seed = 1) {

        const random = PixelEngine.seededRandom(seed);

        ellipse(g, x, y, 24, 8, C.darkOlive);

        ellipse(g, x, y - 11, 23, 15, C.olive);

        for (let i = 0; i < 18; i++) {

            const px = x + (random() - .5) * 37;

            const py = y - 10 - random() * 18;

            ellipse(g, px, py, 6, 5, "#82738f");

            ellipse(g, px - 2, py - 1, 3, 3, "#a3a4bf");

            ellipse(g, px + 2, py - 2, 3, 3, "#d0cddc");

            rect(g, px, py, 1, 1, C.ivory);

        }

    }


    /* ======================================
       CERCA VINTAGE
    ====================================== */

    function drawFence(g, x, y, length) {

        rect(g, x, y - 20, length, 4, C.wood);

        rect(g, x, y - 8, length, 4, C.wood);

        for (let i = 0; i <= length - 5; i += 13) {

            polygon(g, [

                [x + i, y],

                [x + i, y - 27],

                [x + i + 3, y - 32],

                [x + i + 6, y - 27],

                [x + i + 6, y]

            ], C.cream);

            rect(g, x + i + 5, y - 26, 1, 26, C.brown);

        }

    }


    /* ======================================
       BANCO DE JARDÍN
    ====================================== */

    function drawBench(g, x, y) {

        ellipse(g, x + 25, y + 3, 31, 5, "#707b59");

        /* PATAS */

        rect(g, x + 3, y - 15, 4, 15, C.chocolate);

        rect(g, x + 44, y - 15, 4, 15, C.chocolate);

        /* RESPALDO */

        rect(g, x, y - 35, 51, 20, C.chocolate);

        for (let i = 0; i < 3; i++) {

            rect(

                g,

                x + 2,

                y - 33 + i * 6,

                47,

                4,

                C.brown

            );

            rect(

                g,

                x + 2,

                y - 33 + i * 6,

                47,

                1,

                C.beige

            );

        }

        /* ASIENTO */

        polygon(g, [

            [x + 2, y - 16],

            [x + 49, y - 16],

            [x + 54, y - 10],

            [x - 3, y - 10]

        ], C.wood);

        rect(g, x - 3, y - 10, 57, 4, C.chocolate);

        rect(g, x, y - 15, 50, 2, C.beige);

        /* APOYABRAZOS */

        rect(g, x - 2, y - 23, 8, 3, C.chocolate);

        rect(g, x + 46, y - 23, 8, 3, C.chocolate);

    }


    /* ======================================
       FAROL ANTIGUO
    ====================================== */

    function drawLamp(g, x, y) {

        ellipse(g, x, y + 2, 11, 4, "#737e60");

        rect(g, x - 8, y - 4, 16, 4, C.chocolate);

        rect(g, x - 2, y - 53, 4, 49, C.chocolate);

        rect(g, x - 1, y - 50, 1, 44, C.gold);

        rect(g, x - 10, y - 73, 20, 23, C.chocolate);

        rect(g, x - 7, y - 70, 14, 17, "#f4d99d");

        rect(g, x - 4, y - 68, 8, 13, "#fff0c7");

        rect(g, x - 1, y - 71, 2, 19, C.gold);

        polygon(g, [

            [x - 13, y - 73],

            [x, y - 83],

            [x + 13, y - 73]

        ], C.chocolate);

        rect(g, x - 8, y - 75, 16, 2, C.gold);

        ellipse(g, x, y - 84, 3, 3, C.gold);

    }


    /* ======================================
       FUENTE ROMÁNTICA
    ====================================== */

    function drawFountain(g, x, y, time = 0) {

        /* SOMBRA */

        ellipse(g, x, y + 6, 57, 14, "#8d8d76");

        /* BASE DE PIEDRA */

        ellipse(g, x, y, 55, 17, "#8c8b7b");

        ellipse(g, x, y - 5, 53, 17, C.beige);

        ellipse(g, x, y - 9, 48, 14, C.cream);

        /* AGUA */

        ellipse(g, x, y - 9, 42, 11, C.water);

        ellipse(g, x, y - 11, 38, 8, C.waterLight);

        /* ONDAS */

        for (let i = 0; i < 4; i++) {

            const offset = Math.sin(time * 2 + i) * 4;

            rect(

                g,

                x - 28 + i * 15 + offset,

                y - 12 + i % 2 * 5,

                9,

                1,

                "#eef0dc"

            );

        }

        /* PEDESTAL */

        rect(g, x - 7, y - 40, 14, 31, C.beige);

        rect(g, x - 4, y - 38, 5, 28, C.ivory);

        rect(g, x - 12, y - 15, 24, 6, C.cream);

        /* SEGUNDO NIVEL */

        ellipse(g, x, y - 39, 27, 9, C.brown);

        ellipse(g, x, y - 43, 26, 9, C.cream);

        ellipse(g, x, y - 44, 20, 5, C.water);

        /* COLUMNA SUPERIOR */

        rect(g, x - 4, y - 64, 8, 21, C.beige);

        rect(g, x - 2, y - 63, 3, 18, C.ivory);

        ellipse(g, x, y - 65, 10, 4, C.cream);

        /* CHORROS DE AGUA */

        for (const side of [-1, 1]) {

            for (let i = 0; i < 20; i++) {

                const t = i / 20;

                const px = x + side * t * 20;

                const py =

                    y - 66 -

                    Math.sin(t * Math.PI) * 12 +

                    t * 22;

                if (

                    Math.floor(i + time * 15) % 3 !== 0

                ) {

                    rect(g, px, py, 2, 2, C.waterLight);

                }

            }

            for (let i = 0; i < 10; i++) {

                const py =

                    y - 36 +

                    ((i * 5 + time * 20) % 26);

                rect(

                    g,

                    x + side * 23,

                    py,

                    2,

                    3,

                    "#e3efdf"

                );

            }

        }

    }


    /* ======================================
       FLORES SILVESTRES
    ====================================== */

    function drawWildflowers(g) {

        const random = PixelEngine.seededRandom(23);

        for (let i = 0; i < 100; i++) {

            const x = random() * 640;

            const y = 210 + random() * 145;

            const pathWidth = 35 + (y - 184) * .58;

            if (Math.abs(x - 320) < pathWidth + 8) {

                continue;

            }

            const color = [

                C.pink,

                C.ivory,

                C.lavender,

                C.lightGold

            ][Math.floor(random() * 4)];

            line(g, x, y, x, y - 5, C.darkOlive);

            ellipse(g, x, y - 6, 3, 2, color);

            rect(g, x, y - 6, 1, 1, C.gold);

        }

    }


    /* ======================================
       ESCENARIO ESTÁTICO
    ====================================== */

    function drawGarden(g) {

        drawSky(g);

        drawGround(g);

        drawFence(g, 0, 195, 205);

        drawFence(g, 435, 195, 205);

        drawGreenhouse(g);

        drawPath(g);

        /* ÁRBOLES DE CEREZO */

        VillageDecorations.cherryTree(

            g,

            65,

            175,

            11

        );

        VillageDecorations.cherryTree(

            g,

            575,

            175,

            24

        );

        /* ARCO FLORAL */

        MemoryArt.drawFlowerArch(

            g,

            320,

            234,

            1.15

        );

        /* ROSALES */

        drawRoseBush(g, 95, 217, 1);

        drawRoseBush(g, 160, 196, 2);

        drawRoseBush(g, 480, 196, 3);

        drawRoseBush(g, 545, 217, 4);

        drawRoseBush(g, 43, 316, 5);

        drawRoseBush(g, 597, 316, 6);

        /* HORTENSIAS */

        drawHydrangea(g, 49, 249, 11);

        drawHydrangea(g, 135, 286, 12);

        drawHydrangea(g, 505, 286, 13);

        drawHydrangea(g, 591, 249, 14);

        /* LAVANDAS */

        for (let i = 0; i < 5; i++) {

            drawLavender(

                g,

                75 + i * 23,

                344 - i * 7,

                i + 20

            );

            drawLavender(

                g,

                565 - i * 23,

                344 - i * 7,

                i + 30

            );

        }

        drawWildflowers(g);

        /* MOBILIARIO */

        drawBench(g, 106, 255);

        drawBench(g, 483, 255);

        drawLamp(g, 203, 254);

        drawLamp(g, 437, 254);

        MemoryArt.drawRosePlanter(g, 225, 209, .7);

        MemoryArt.drawRosePlanter(g, 415, 209, .7);

        MemoryArt.drawButterflyLantern(g, 171, 316, .65);

        MemoryArt.drawButterflyLantern(g, 469, 316, .65);

    }


    /* ======================================
       CREAR ESCENARIO ANIMADO
    ====================================== */

    function createScene() {

        const scene = element(

            "div",

            "bg-scene"

        );

        const background = PixelEngine.create(

            640,

            360,

            { resolution: 2 }

        );

        drawGarden(background);

        const g = PixelEngine.create(

            640,

            360,

            { resolution: 2 }

        );

        g.canvas.className = "bg-scene-canvas";

        scene.appendChild(g.canvas);

        const butterflies = [

            { x: 110, y: 110, theme: "rose", offset: 0 },

            { x: 220, y: 145, theme: "golden", offset: 2 },

            { x: 420, y: 105, theme: "ivory", offset: 4 },

            { x: 540, y: 155, theme: "burgundy", offset: 6 },

            { x: 80, y: 260, theme: "lavender", offset: 8 },

            { x: 510, y: 260, theme: "rose", offset: 10 }

        ];

        function render(time) {

            g.clear();

            g.ctx.drawImage(

                background.canvas,

                0,

                0,

                640,

                360

            );

            drawFountain(g, 320, 280, time);

            butterflies.forEach(butterfly => {

                const t = time + butterfly.offset;

                const x =

                    butterfly.x +

                    Math.sin(t * .8) * 25;

                const y =

                    butterfly.y +

                    Math.cos(t * 1.1) * 13;

                MemoryArt.drawFlyingButterfly(

                    g,

                    x,

                    y,

                    t,

                    butterfly.theme,

                    .65

                );

            });

            VillageDecorations.fallingPetals(

                g,

                640,

                360,

                time

            );

        }

        render(0);

        if (

            !window.matchMedia(

                "(prefers-reduced-motion: reduce)"

            ).matches

        ) {

            const stop = PixelEngine.animate(({ time }) => {

                render(time);

            });

            animations.push(stop);

        }

        scene.append(

            createBunny("rosie"),

            createBunny("cherry")

        );

        return scene;

    }


    /* ======================================
       CONEJITOS PERSONALIZADOS
    ====================================== */

    function createBunny(key) {

        const original =

            originalCharacters[key] ||

            (

                key === "rosie"

                    ? BunnyCharacters.roseBunny

                    : BunnyCharacters.burgundyBunny

            );

        const bunny = BunnyCharacters.create({

            name: original.name,

            theme: key === "rosie"

                ? "rose"

                : "burgundy"

        });

        bunny.appearance = {

            ...original.appearance

        };

        bunny.direction = key === "rosie" ? 1 : -1;

        bunnies[key] = bunny;

        const wrapper = element(

            "div",

            "bg-bunny bg-bunny-" + key

        );

        const portrait = element(

            "div",

            "bg-bunny-portrait"

        );

        portrait.appendChild(

            bunny.renderer.canvas

        );

        const name = element(

            "span",

            "bg-bunny-name",

            bunny.name

        );

        wrapper.append(portrait, name);

        BunnyCharacters.render(bunny, 0);

        if (

            !window.matchMedia(

                "(prefers-reduced-motion: reduce)"

            ).matches

        ) {

            animations.push(

                BunnyCharacters.animate(bunny)

            );

        }

        wrapper.addEventListener("click", () => {

            react(key, "love");

        });

        return wrapper;

    }


    /* ======================================
       REACCIONES DE LOS CONEJITOS
    ====================================== */

    function react(key, emotion) {

        const bunny = bunnies[key];

        if (!bunny) return;

        BunnyExpressions.set(

            bunny,

            emotion,

            2200

        );

        if (

            window.matchMedia(

                "(prefers-reduced-motion: reduce)"

            ).matches

        ) {

            BunnyCharacters.render(bunny, 0);

        }

    }


    /* ======================================
       ENCABEZADO
    ====================================== */

    function createHeader() {

        const header = element(

            "header",

            "bg-header"

        );

        const back = button(

            "bg-back",

            "← Villa Rosal",

            requestExit

        );

        header.append(

            back,

            element("div", "bg-ornament", "❦"),

            element("span", "bg-chapter", "CAPÍTULO V"),

            element("h2", "bg-title", "Jardín de Mariposas"),

            element(

                "p",

                "bg-subtitle",

                "Cada recuerdo es una flor en nuestro jardín."

            )

        );

        return header;

    }


    /* ======================================
       PANTALLA DE SELECCIÓN
    ====================================== */

    function showSelection() {

        ButterflyMemory.destroy();

        clearInterval(timer);

        removeVictory();

        cardElements.clear();

        content.replaceChildren();

        const selection = element(

            "section",

            "bg-selection"

        );

        selection.append(

            element(

                "div",

                "bg-section-ornament",

                "❦"

            ),

            element(

                "h3",

                "bg-section-title",

                "Un jardín de recuerdos"

            ),

            element(

                "p",

                "bg-description",

                "Descubran pequeños tesoros y encuentren sus parejas."

            )

        );

        /* MUESTRA DE CARTAS */

        const preview = element(

            "div",

            "bg-collection-preview"

        );

        [

            "rose-butterfly",

            "rose",

            "heart",

            "lavender",

            "golden-butterfly"

        ].forEach(id => {

            const frame = element(

                "div",

                "bg-preview-card"

            );

            frame.appendChild(

                MemoryArt.createFront(id)

            );

            preview.appendChild(frame);

        });

        selection.appendChild(preview);


        /* MODALIDAD */

        selection.appendChild(

            element(

                "h4",

                "bg-small-title",

                "Elige cómo jugar"

            )

        );

        const modes = element(

            "div",

            "bg-mode-options"

        );

        Object.entries(ButterflyMemory.MODES)

            .forEach(([key, settings]) => {

                const option = button(

                    "bg-mode-card",

                    "",

                    () => {

                        mode = key;

                        updateSelection();

                    }

                );

                option.dataset.mode = key;

                option.append(

                    element(

                        "span",

                        "bg-option-symbol",

                        key === "cooperative"

                            ? "♡ ♡"

                            : "♛"

                    ),

                    element(

                        "strong",

                        "bg-option-name",

                        settings.name

                    ),

                    element(

                        "small",

                        "bg-option-description",

                        settings.description

                    )

                );

                modes.appendChild(option);

            });

        selection.appendChild(modes);


        /* DIFICULTAD */

        selection.appendChild(

            element(

                "h4",

                "bg-small-title",

                "Elige tu jardín"

            )

        );

        const levels = element(

            "div",

            "bg-difficulty-options"

        );

        Object.entries(ButterflyMemory.DIFFICULTIES)

            .forEach(([key, settings], index) => {

                const option = button(

                    "bg-difficulty-card",

                    "",

                    () => {

                        difficulty = key;

                        updateSelection();

                    }

                );

                option.dataset.difficulty = key;

                option.append(

                    element(

                        "span",

                        "bg-option-symbol",

                        "♡".repeat(index + 1)

                    ),

                    element(

                        "strong",

                        "bg-option-name",

                        settings.name

                    ),

                    element(

                        "small",

                        "bg-option-description",

                        settings.cards + " cartas · " +

                        settings.pairs + " parejas"

                    )

                );

                levels.appendChild(option);

            });

        selection.appendChild(levels);


        /* RECOMPENSAS */

        selection.appendChild(

            element(

                "h4",

                "bg-small-title",

                "Tesoros para nuestro jardín secreto"

            )

        );

        const rewards = element(

            "div",

            "bg-reward-collection"

        );

        const unlocked =

            ButterflyMemory.getUnlockedRewards();

        Object.values(ButterflyMemory.REWARDS)

            .forEach(reward => {

                const obtained = unlocked.includes(

                    reward.id

                );

                const card = element(

                    "div",

                    "bg-reward-card"

                );

                card.classList.toggle(

                    "unlocked",

                    obtained

                );

                card.append(

                    MemoryArt.createReward(reward.id),

                    element(

                        "strong",

                        "bg-reward-name",

                        reward.name

                    ),

                    element(

                        "small",

                        "bg-reward-status",

                        obtained

                            ? "✓ Desbloqueado"

                            : "Por descubrir"

                    )

                );

                rewards.appendChild(card);

            });

        selection.appendChild(rewards);

        selection.appendChild(

            button(

                "bg-primary-button",

                "Comenzar nuestra aventura ♡",

                startGame

            )

        );

        content.appendChild(selection);

        updateSelection();

    }


    /* ======================================
       ACTUALIZAR OPCIONES SELECCIONADAS
    ====================================== */

    function updateSelection() {

        content.querySelectorAll("[data-mode]")

            .forEach(node => {

                const selected = node.dataset.mode === mode;

                node.classList.toggle(

                    "selected",

                    selected

                );

                node.setAttribute(

                    "aria-pressed",

                    String(selected)

                );

            });

        content.querySelectorAll("[data-difficulty]")

            .forEach(node => {

                const selected =

                    node.dataset.difficulty === difficulty;

                node.classList.toggle(

                    "selected",

                    selected

                );

                node.setAttribute(

                    "aria-pressed",

                    String(selected)

                );

            });

    }


    /* ======================================
       TARJETAS DE JUGADORES
    ====================================== */

    function createPlayerCard(key, theme) {

        const card = element(

            "div",

            "bg-player-card bg-player-" + theme

        );

        const name = element(

            "h4",

            "bg-player-name",

            bunnies[key].name

        );

        const score = element(

            "strong",

            "bg-player-score",

            "0"

        );

        const attempts = element(

            "small",

            "bg-player-attempts",

            "0 intentos"

        );

        const status = element(

            "span",

            "bg-player-status",

            ""

        );

        const art = MemoryArt.createFront(

            theme === "rose"

                ? "rose-butterfly"

                : "burgundy-butterfly"

        );

        card.append(

            art,

            name,

            score,

            element("small", "bg-score-label", "Parejas"),

            attempts,

            status

        );

        playerElements[key] = {

            card,

            name,

            score,

            attempts,

            status

        };

        return card;

    }


    /* ======================================
       ESTADÍSTICAS
    ====================================== */

    function createStat(label, initial, key) {

        const stat = element(

            "div",

            "bg-stat"

        );

        const value = element(

            "strong",

            "bg-stat-value",

            initial

        );

        stat.append(

            element("small", "bg-stat-label", label),

            value

        );

        gameUI[key] = value;

        return stat;

    }


    /* ======================================
       CREAR TABLERO
    ====================================== */

    function createBoard(state) {

        const board = element(

            "div",

            "bg-memory-board"

        );

        board.style.setProperty(

            "--memory-columns",

            state.columns

        );

        board.dataset.difficulty = state.difficulty;

        cardElements.clear();

        state.cards.forEach((card, index) => {

            const tile = button(

                "bg-memory-card",

                "",

                () => {

                    ButterflyMemory.flipCard(card.id);

                }

            );

            tile.dataset.cardId = card.id;

            tile.setAttribute(

                "aria-label",

                "Carta " + (index + 1) + " boca abajo"

            );

            const inner = element(

                "div",

                "bg-card-inner"

            );

            const back = element(

                "div",

                "bg-card-face bg-card-back"

            );

            const front = element(

                "div",

                "bg-card-face bg-card-front"

            );

            back.appendChild(

                MemoryArt.createBack()

            );

            front.appendChild(

                MemoryArt.createFront(card.artworkId)

            );

            const mark = element(

                "span",

                "bg-match-mark",

                "♡"

            );

            front.appendChild(mark);

            inner.append(back, front);

            tile.appendChild(inner);

            board.appendChild(tile);

            cardElements.set(card.id, {

                tile,

                mark,

                index

            });

        });

        return board;

    }


    /* ======================================
       INICIAR MINIJUEGO
    ====================================== */

    function startGame() {

        clearInterval(timer);

        removeVictory();

        content.replaceChildren();

        gameUI = {};

        playerElements = {};

        const state = ButterflyMemory.start({

            difficulty,

            mode,

            playerOne: bunnies.rosie.name,

            playerTwo: bunnies.cherry.name

        });

        const game = element(

            "section",

            "bg-game"

        );

        const controls = element(

            "div",

            "bg-game-controls"

        );

        controls.append(

            button(

                "bg-secondary-button",

                "← Selección",

                () => {

                    if (confirmLeavingGame()) {

                        showSelection();

                    }

                }

            ),

            button(

                "bg-secondary-button",

                "↻ Reiniciar",

                () => {

                    if (confirmLeavingGame()) {

                        startGame();

                    }

                }

            )

        );

        game.appendChild(controls);

        game.append(

            element(

                "h3",

                "bg-section-title",

                ButterflyMemory.MODES[mode].name

            ),

            element(

                "p",

                "bg-description",

                ButterflyMemory.DIFFICULTIES[difficulty].name

            )

        );

        /* JUGADORES */

        const players = element(

            "div",

            "bg-players"

        );

        players.append(

            createPlayerCard("rosie", "rose"),

            createPlayerCard("cherry", "burgundy")

        );

        game.appendChild(players);

        /* ESTADÍSTICAS */

        const stats = element(

            "div",

            "bg-stats"

        );

        stats.append(

            createStat("Parejas", "0 / " + state.totalPairs, "pairs"),

            createStat("Tiempo", "00:00", "time"),

            createStat("Intentos", "0", "attempts"),

            createStat("Precisión", "0%", "accuracy")

        );

        game.appendChild(stats);

        /* PROGRESO */

        const progress = element(

            "div",

            "bg-progress"

        );

        const bar = element(

            "div",

            "bg-progress-bar"

        );

        progress.appendChild(bar);

        gameUI.progress = bar;

        game.appendChild(progress);

        /* TURNO */

        const turnPanel = element(

            "div",

            "bg-turn-panel"

        );

        gameUI.turn = element(

            "h4",

            "bg-turn-name"

        );

        gameUI.message = element(

            "p",

            "bg-game-message",

            "Elige dos cartas para descubrir una pareja."

        );

        gameUI.message.setAttribute(

            "aria-live",

            "polite"

        );

        turnPanel.append(

            element("span", "bg-turn-label", "TURNO ACTUAL"),

            gameUI.turn,

            gameUI.message

        );

        game.appendChild(turnPanel);

        /* TABLERO */

        game.appendChild(

            createBoard(state)

        );

        game.appendChild(

            element(

                "p",

                "bg-game-hint",

                "Recuerda cada pequeño tesoro. ♡"

            )

        );

        content.appendChild(game);

        updateGame();

        timer = setInterval(() => {

            if (gameUI.time) {

                gameUI.time.textContent =

                    ButterflyMemory.formatTime(

                        ButterflyMemory.getElapsedSeconds()

                    );

            }

        }, 250);

        game.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    /* ======================================
       ACTUALIZAR ESTADO VISUAL
    ====================================== */

    function updateGame() {

        const state = ButterflyMemory.getState();

        if (!state || !gameUI.pairs) return;

        const current = state.players[state.currentPlayer];

        /* CARTAS */

        state.cards.forEach(card => {

            const view = cardElements.get(card.id);

            if (!view) return;

            view.tile.classList.toggle(

                "revealed",

                card.revealed || card.matched

            );

            view.tile.classList.toggle(

                "matched",

                card.matched

            );

            view.tile.classList.toggle(

                "matched-rose",

                card.matchedBy === "rosie"

            );

            view.tile.classList.toggle(

                "matched-burgundy",

                card.matchedBy === "cherry"

            );

            view.tile.disabled =

                !ButterflyMemory.canFlip(card.id);

            view.tile.setAttribute(

                "aria-label",

                card.revealed || card.matched

                    ? card.name

                    : "Carta " + (view.index + 1) + " boca abajo"

            );

        });

        /* JUGADORES */

        state.players.forEach(player => {

            const view = playerElements[player.id];

            if (!view) return;

            const active =

                player.id === current.id &&

                !state.completed;

            view.card.classList.toggle(

                "active",

                active

            );

            view.score.textContent = player.pairs;

            view.attempts.textContent =

                player.attempts + " intentos";

            view.status.textContent =

                active ? "♡ Tu turno" : "";

        });

        /* ESTADÍSTICAS */

        gameUI.pairs.textContent =

            state.matchedPairs + " / " + state.totalPairs;

        gameUI.attempts.textContent = state.attempts;

        gameUI.accuracy.textContent =

            ButterflyMemory.getAccuracy() + "%";

        gameUI.progress.style.width =

            ButterflyMemory.getProgress() + "%";

        gameUI.turn.textContent = state.completed

            ? "Jardín completado"

            : current.name;

    }


    /* ======================================
       MENSAJES
    ====================================== */

    function showGameMessage(text, type = "neutral") {

        if (!gameUI.message) return;

        gameUI.message.textContent = text;

        gameUI.message.dataset.type = type;

    }


    /* ======================================
       ESCUCHAR EVENTOS DEL MOTOR
    ====================================== */

    function listen(name, callback) {

        const eventName = "memory:" + name;

        document.addEventListener(

            eventName,

            callback

        );

        listeners.push({

            name: eventName,

            callback

        });

    }

    function registerEvents() {

        listen("card-flipped", () => {

            updateGame();

        });

        listen("cards-hidden", () => {

            updateGame();

        });

        listen("turn", () => {

            updateGame();

        });

        listen("message", event => {

            showGameMessage(

                event.detail.text,

                event.detail.type

            );

        });

        listen("match", event => {

            const result = event.detail;

            react(result.playerId, "excited");

            updateGame();

        });

        listen("mismatch", event => {

            react(

                event.detail.playerId,

                "thinking"

            );

            updateGame();

        });

        listen("streak", event => {

            react(

                event.detail.playerId,

                "happy"

            );

        });

        listen("finished", event => {

            updateGame();

            clearInterval(timer);

            celebrate(event.detail);

        });

    }


    /* ======================================
       CONFIRMACIÓN DE SALIDA
    ====================================== */

    function confirmLeavingGame() {

        const state = ButterflyMemory.getState();

        if (!state || state.completed) {

            return true;

        }

        if (

            state.attempts === 0 &&

            state.selectedCards.length === 0

        ) {

            return true;

        }

        return window.confirm(

            "¿Quieres abandonar esta partida? Se perderá el progreso actual."

        );

    }

    function requestExit() {

        if (confirmLeavingGame()) {

            close();

        }

    }


    /* ======================================
       CELEBRACIÓN DE VICTORIA
    ====================================== */

    function celebrate(result) {

        removeVictory();

        if (

            result.winner === "together" ||

            result.winner === "draw"

        ) {

            react("rosie", "excited");

            react("cherry", "excited");

        } else {

            react(result.winner, "excited");

            react(

                result.winner === "rosie"

                    ? "cherry"

                    : "rosie",

                "happy"

            );

        }

        victoryPanel = element(

            "div",

            "bg-victory-overlay"

        );

        const panel = element(

            "div",

            "bg-victory-panel"

        );

        panel.setAttribute("role", "dialog");

        panel.setAttribute("aria-modal", "true");

        panel.setAttribute(

            "aria-label",

            "Resultado de la partida"

        );

        /* MARIPOSAS DECORATIVAS */

        const decorations = element(

            "div",

            "bg-victory-butterflies"

        );

        [

            "rose-butterfly",

            "golden-butterfly",

            "burgundy-butterfly"

        ].forEach(id => {

            decorations.appendChild(

                MemoryArt.createFront(id)

            );

        });

        panel.appendChild(decorations);

        let title = "Un hermoso recuerdo";

        let message =

            "Han llenado el jardín de pequeños recuerdos.";

        if (result.winner === "draw") {

            title = "Dos corazones, una victoria";

            message = "¡Ambos encontraron la misma cantidad de parejas!";

        } else if (result.winner !== "together") {

            title = result.winnerName + " ¡gana!";

            message = "¡Una dulce victoria entre mariposas!";

        }

        panel.append(

            element("div", "bg-victory-symbol", "❦"),

            element("h3", "bg-victory-title", title),

            element("p", "bg-victory-message", message)

        );

        /* RESULTADOS */

        const results = element(

            "div",

            "bg-victory-results"

        );

        [

            ["Parejas", result.pairs],

            ["Tiempo", result.time],

            ["Intentos", result.attempts],

            ["Precisión", result.accuracy + "%"]

        ].forEach(([label, value]) => {

            const stat = element(

                "div",

                "bg-victory-stat"

            );

            stat.append(

                element("small", "", label),

                element("strong", "", value)

            );

            results.appendChild(stat);

        });

        panel.appendChild(results);

        if (result.newRecord) {

            panel.appendChild(

                element(

                    "p",

                    "bg-new-record",

                    "✦ ¡Nuevo récord! ✦"

                )

            );

        }

        /* RECOMPENSA */

        if (result.reward) {

            const reward = element(

                "div",

                "bg-victory-reward"

            );

            reward.append(

                element(

                    "small",

                    "bg-reward-heading",

                    result.reward.newReward

                        ? "NUEVO TESORO DEL JARDÍN"

                        : "TU TESORO DEL JARDÍN"

                ),

                MemoryArt.createReward(result.reward.id),

                element(

                    "strong",

                    "bg-reward-name",

                    result.reward.name

                ),

                element(

                    "p",

                    "bg-reward-description",

                    result.reward.description

                )

            );

            if (!result.reward.saved) {

                reward.appendChild(

                    element(

                        "small",

                        "bg-reward-status",

                        "No se pudo guardar la recompensa en este navegador."

                    )

                );

            }

            panel.appendChild(reward);

        }

        /* BOTONES */

        const actions = element(

            "div",

            "bg-victory-actions"

        );

        const replay = button(

            "bg-primary-button",

            "Jugar otra vez ♡",

            startGame

        );

        actions.append(

            replay,

            button(

                "bg-secondary-button",

                "Elegir otro jardín",

                showSelection

            ),

            button(

                "bg-secondary-button",

                "Volver al pueblo",

                () => close()

            )

        );

        panel.appendChild(actions);

        victoryPanel.appendChild(panel);

        root.appendChild(victoryPanel);

        replay.focus();

    }


    /* ======================================
       ELIMINAR CELEBRACIÓN
    ====================================== */

    function removeVictory() {

        if (victoryPanel) {

            victoryPanel.remove();

            victoryPanel = null;

        }

    }


    /* ======================================
       PIE DE PÁGINA
    ====================================== */

    function createFooter() {

        const footer = element(

            "footer",

            "bg-footer"

        );

        footer.append(

            element("div", "bg-ornament", "❦"),

            element(

                "p",

                "",

                "Donde las mariposas llevan nuestros recuerdos."

            ),

            element(

                "small",

                "",

                "Hecho para dos corazones."

            )

        );

        return footer;

    }


    /* ======================================
       ABRIR MARIPOSAS
    ====================================== */

    function open(target, options = {}) {

        const host = typeof target === "string"

            ? document.getElementById(target)

            : target;

        if (!host) {

            throw new Error(

                "No se encontró el contenedor de Jardín de Mariposas."

            );

        }

        if (root) {

            close(false);

        }

        exitCallback = options.onExit || null;

        originalCharacters = options.characters || {};

        difficulty = "easy";

        mode = "cooperative";

        root = element(

            "div",

            "butterfly-garden"

        );

        content = element(

            "main",

            "bg-content"

        );

        root.append(

            createHeader(),

            createScene(),

            content,

            createFooter()

        );

        host.appendChild(root);

        registerEvents();

        showSelection();

        return root;

    }


    /* ======================================
       CERRAR Y LIMPIAR
    ====================================== */

    function close(notify = true) {

        ButterflyMemory.destroy();

        clearInterval(timer);

        timer = null;

        animations.forEach(stop => {

            if (typeof stop === "function") {

                stop();

            }

        });

        animations = [];

        listeners.forEach(listener => {

            document.removeEventListener(

                listener.name,

                listener.callback

            );

        });

        listeners = [];

        removeVictory();

        cardElements.clear();

        playerElements = {};

        gameUI = {};

        bunnies = {};

        if (root) {

            root.remove();

        }

        root = null;

        content = null;

        const callback = exitCallback;

        exitCallback = null;

        if (

            notify &&

            typeof callback === "function"

        ) {

            callback();

        }

    }


    /* ======================================
       API PÚBLICA
    ====================================== */

    return {

        open,

        close

    };

})();