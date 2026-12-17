/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   MARIPOSAS
   VINTAGE PIXEL ART COLLECTION
========================================== */

const MemoryArt = (() => {

    const WIDTH = 96;
    const HEIGHT = 128;

    const C = {

        cream: "#f1e3ce",
        ivory: "#fff4e5",
        paper: "#e9d8bb",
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
        dark: "#261c22",
        brown: "#9c6d59",

        olive: "#788064",
        lightOlive: "#a3aa83",
        darkOlive: "#505a43",

        lavender: "#92809f",
        lightLavender: "#c5b5cf",
        purple: "#69556f",

        blue: "#a3a4bf",
        lightBlue: "#d0cddc",

        white: "#fffaf0"

    };


    /* ======================================
       HERRAMIENTAS GRÁFICAS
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
       PEQUEÑOS BRILLOS
    ====================================== */

    function sparkle(g, x, y, color = C.gold) {

        rect(g, x - 1, y - 4, 3, 9, color);

        rect(g, x - 4, y - 1, 9, 3, color);

        rect(g, x, y, 1, 1, C.white);

    }


    /* ======================================
       CORAZONES PIXEL ART
    ====================================== */

    function heart(g, x, y, size, color) {

        polygon(g, [

            [x, y + size],

            [x - size, y],

            [x - size, y - size / 2],

            [x - size / 2, y - size],

            [x, y - size / 2],

            [x + size / 2, y - size],

            [x + size, y - size / 2],

            [x + size, y]

        ], color);

    }


    /* ======================================
       HOJAS BOTÁNICAS
    ====================================== */

    function leaf(g, x, y, direction = 1, size = 1) {

        polygon(g, [

            [x, y],

            [x + direction * 5 * size, y - 9 * size],

            [x + direction * 13 * size, y - 13 * size],

            [x + direction * 11 * size, y - 4 * size],

            [x + direction * 5 * size, y + 1]

        ], C.darkOlive);

        polygon(g, [

            [x + direction * 2 * size, y - 1],

            [x + direction * 6 * size, y - 8 * size],

            [x + direction * 11 * size, y - 11 * size],

            [x + direction * 9 * size, y - 4 * size]

        ], C.olive);

        line(

            g,

            x,

            y,

            x + direction * 10 * size,

            y - 10 * size,

            C.lightOlive

        );

    }


    /* ======================================
       ROSAS PEQUEÑAS DECORATIVAS
    ====================================== */

    function tinyRose(g, x, y) {

        ellipse(g, x - 4, y + 3, 4, 2, C.olive);

        ellipse(g, x + 4, y + 3, 4, 2, C.darkOlive);

        ellipse(g, x, y, 5, 4, C.wine);

        ellipse(g, x - 2, y - 1, 3, 3, C.rose);

        ellipse(g, x + 2, y - 1, 3, 3, C.pink);

        ellipse(g, x, y, 2, 2, C.burgundy);

        rect(g, x - 1, y - 2, 2, 1, C.lightPink);

    }


    /* ======================================
       TEXTURA DE PAPEL ANTIGUO
    ====================================== */

    function paperTexture(g, seed = 1875) {

        const random = PixelEngine.seededRandom(seed);

        for (let i = 0; i < 350; i++) {

            const x = 5 + Math.floor(random() * 86);

            const y = 5 + Math.floor(random() * 118);

            rect(

                g,

                x,

                y,

                random() > .8 ? 2 : 1,

                1,

                random() > .5

                    ? "#b49a6818"

                    : "#ffffff55"

            );

        }

    }


    /* ======================================
       ESQUINAS ORNAMENTALES
    ====================================== */

    function corner(g, x, y, dx, dy, color) {

        line(g, x, y, x + dx * 12, y, color);

        line(g, x, y, x, y + dy * 12, color);

        line(

            g,

            x + dx * 3,

            y + dy * 3,

            x + dx * 9,

            y + dy * 3,

            color

        );

        line(

            g,

            x + dx * 3,

            y + dy * 3,

            x + dx * 3,

            y + dy * 9,

            color

        );

        ellipse(

            g,

            x + dx * 7,

            y + dy * 7,

            2,

            2,

            color

        );

    }


    /* ======================================
       MARCO FRONTAL DE LAS CARTAS
    ====================================== */

    function drawFrame(g) {

        g.clear(C.chocolate);

        rect(g, 2, 2, 92, 124, C.gold);

        rect(g, 4, 4, 88, 120, C.ivory);

        rect(g, 7, 7, 82, 114, C.darkGold);

        rect(g, 8, 8, 80, 112, C.paper);

        rect(g, 10, 10, 76, 108, C.cream);

        paperTexture(g);

        corner(g, 12, 12, 1, 1, C.gold);

        corner(g, 83, 12, -1, 1, C.gold);

        corner(g, 12, 115, 1, -1, C.gold);

        corner(g, 83, 115, -1, -1, C.gold);

        /* MEDALLÓN CENTRAL */

        ellipse(g, 48, 61, 33, 42, C.gold);

        ellipse(g, 48, 61, 31, 40, C.ivory);

        ellipse(g, 48, 61, 29, 38, "#f8ecd9");

        /* ORNAMENTOS */

        tinyRose(g, 48, 15);

        tinyRose(g, 48, 112);

        sparkle(g, 19, 61, C.lightGold);

        sparkle(g, 77, 61, C.lightGold);

    }


    /* ======================================
       01–04. MARIPOSAS

       ALAS SIMÉTRICAS Y DETALLES
       DE COLECCIÓN ENTOMOLÓGICA
    ====================================== */

    function drawButterfly(

        g,

        base,

        light,

        dark,

        accent

    ) {

        const x = 48;

        const y = 61;

        /* ALAS SUPERIORES */

        for (const side of [-1, 1]) {

            polygon(g, [

                [x, y],

                [x + side * 8, y - 19],

                [x + side * 20, y - 26],

                [x + side * 27, y - 22],

                [x + side * 28, y - 11],

                [x + side * 22, y - 2],

                [x + side * 10, y + 5]

            ], dark);

            polygon(g, [

                [x + side * 3, y - 1],

                [x + side * 10, y - 17],

                [x + side * 20, y - 23],

                [x + side * 24, y - 20],

                [x + side * 25, y - 12],

                [x + side * 19, y - 3],

                [x + side * 10, y + 1]

            ], base);

            ellipse(

                g,

                x + side * 17,

                y - 15,

                7,

                6,

                light

            );

            /* ALAS INFERIORES */

            polygon(g, [

                [x, y],

                [x + side * 16, y + 2],

                [x + side * 23, y + 12],

                [x + side * 20, y + 23],

                [x + side * 10, y + 25],

                [x + side * 5, y + 17]

            ], dark);

            polygon(g, [

                [x + side * 3, y + 3],

                [x + side * 14, y + 5],

                [x + side * 20, y + 13],

                [x + side * 17, y + 20],

                [x + side * 11, y + 21],

                [x + side * 7, y + 15]

            ], base);

            ellipse(

                g,

                x + side * 14,

                y + 13,

                5,

                6,

                light

            );

            /* VENAS */

            line(

                g,

                x + side * 3,

                y,

                x + side * 20,

                y - 19,

                dark

            );

            line(

                g,

                x + side * 5,

                y + 1,

                x + side * 23,

                y - 9,

                dark

            );

            line(

                g,

                x + side * 3,

                y + 5,

                x + side * 16,

                y + 19,

                dark

            );

            /* MANCHAS DECORATIVAS */

            ellipse(

                g,

                x + side * 21,

                y - 13,

                3,

                4,

                accent

            );

            ellipse(

                g,

                x + side * 14,

                y + 15,

                3,

                3,

                dark

            );

            ellipse(

                g,

                x + side * 14,

                y + 15,

                1,

                1,

                accent

            );

            rect(

                g,

                x + side * 23,

                y - 20,

                2,

                2,

                C.white

            );

            /* ANTENAS */

            line(

                g,

                x,

                y - 12,

                x + side * 5,

                y - 23,

                C.chocolate

            );

            ellipse(

                g,

                x + side * 6,

                y - 24,

                2,

                2,

                C.gold

            );

        }

        /* CUERPO */

        ellipse(g, x, y + 3, 3, 16, C.chocolate);

        ellipse(g, x, y - 12, 4, 5, C.dark);

        rect(g, x - 1, y - 5, 2, 17, C.gold);

        rect(g, x - 1, y - 13, 1, 2, C.white);

        sparkle(g, 29, 32, C.lightGold);

        sparkle(g, 67, 88, C.lightGold);

    }


    /* ======================================
       05. ROSA INGLESA
    ====================================== */

    function drawRose(g) {

        /* TALLO */

        line(g, 48, 59, 46, 94, C.darkOlive);

        line(g, 49, 60, 47, 93, C.olive);

        leaf(g, 47, 81, -1, 1.5);

        leaf(g, 48, 73, 1, 1.4);

        /* PÉTALOS EXTERIORES */

        ellipse(g, 48, 48, 22, 20, C.wine);

        ellipse(g, 35, 45, 11, 12, C.rose);

        ellipse(g, 59, 43, 12, 13, C.pink);

        ellipse(g, 47, 34, 13, 9, C.lightPink);

        ellipse(g, 39, 57, 12, 10, C.pink);

        ellipse(g, 57, 57, 11, 10, C.rose);

        /* PÉTALOS INTERIORES */

        ellipse(g, 48, 46, 14, 13, C.wine);

        ellipse(g, 43, 43, 10, 8, C.pink);

        ellipse(g, 54, 45, 8, 9, C.rose);

        ellipse(g, 47, 53, 9, 7, C.lightPink);

        ellipse(g, 48, 45, 7, 7, C.burgundy);

        ellipse(g, 46, 43, 5, 4, C.rose);

        ellipse(g, 50, 46, 3, 3, C.pink);

        rect(g, 45, 40, 5, 1, C.white);

        /* CÁLIZ */

        polygon(g, [

            [39, 63],

            [48, 67],

            [57, 63],

            [48, 73]

        ], C.darkOlive);

        sparkle(g, 69, 34, C.lightGold);

    }


    /* ======================================
       06. RAMITO DE LAVANDA
    ====================================== */

    function drawLavender(g) {

        const stems = [

            { x: 31, y: 45, end: 46 },

            { x: 41, y: 32, end: 48 },

            { x: 53, y: 28, end: 49 },

            { x: 65, y: 42, end: 50 }

        ];

        stems.forEach(stem => {

            line(

                g,

                stem.x,

                stem.y,

                stem.end,

                94,

                C.darkOlive

            );

            for (let i = 0; i < 6; i++) {

                const y = stem.y + i * 5;

                const x = stem.x +

                    (stem.end - stem.x) *

                    (y - stem.y) /

                    (94 - stem.y);

                ellipse(g, x - 3, y, 4, 3, C.purple);

                ellipse(g, x + 3, y + 2, 4, 3, C.lavender);

                ellipse(

                    g,

                    x - 3,

                    y - 1,

                    2,

                    2,

                    C.lightLavender

                );

                rect(

                    g,

                    x + 2,

                    y,

                    2,

                    1,

                    C.lightLavender

                );

            }

        });

        leaf(g, 45, 83, -1, 1);

        leaf(g, 50, 79, 1, 1);

        /* CINTA DEL RAMITO */

        polygon(g, [

            [48, 86],

            [37, 80],

            [35, 89],

            [48, 90]

        ], C.rose);

        polygon(g, [

            [48, 86],

            [60, 80],

            [62, 89],

            [48, 90]

        ], C.pink);

        rect(g, 45, 85, 7, 6, C.wine);

        rect(g, 46, 86, 5, 2, C.lightPink);

        line(g, 46, 90, 40, 97, C.rose);

        line(g, 50, 90, 56, 97, C.rose);

    }


    /* ======================================
       07. HORTENSIA VINTAGE
    ====================================== */

    function drawHydrangea(g) {

        line(g, 48, 59, 48, 94, C.darkOlive);

        leaf(g, 48, 84, -1, 1.6);

        leaf(g, 48, 77, 1, 1.5);

        ellipse(g, 48, 49, 23, 23, C.purple);

        const flowers = [

            [34, 35], [46, 30], [59, 34],

            [28, 47], [40, 44], [53, 43],

            [66, 47], [33, 59], [46, 57],

            [59, 59], [45, 68]

        ];

        flowers.forEach(([x, y], index) => {

            const base = index % 2 === 0

                ? C.blue

                : C.lavender;

            ellipse(g, x - 4, y, 5, 5, base);

            ellipse(g, x + 4, y, 5, 5, base);

            ellipse(g, x, y - 4, 5, 5, C.lightBlue);

            ellipse(g, x, y + 4, 5, 5, base);

            ellipse(g, x, y, 3, 3, C.ivory);

            rect(g, x, y, 1, 1, C.gold);

        });

        sparkle(g, 68, 29, C.lightGold);

    }


    /* ======================================
       08. TULIPÁN ROMÁNTICO
    ====================================== */

    function drawTulip(g) {

        line(g, 48, 51, 48, 95, C.darkOlive);

        rect(g, 48, 57, 2, 35, C.olive);

        polygon(g, [

            [47, 88],

            [28, 69],

            [25, 53],

            [39, 65],

            [49, 80]

        ], C.darkOlive);

        polygon(g, [

            [47, 85],

            [31, 68],

            [29, 59],

            [40, 69]

        ], C.lightOlive);

        polygon(g, [

            [49, 91],

            [65, 75],

            [70, 57],

            [57, 67],

            [49, 82]

        ], C.olive);

        line(g, 50, 87, 65, 67, C.lightOlive);

        /* FLOR */

        polygon(g, [

            [27, 32],

            [36, 37],

            [47, 27],

            [57, 37],

            [68, 32],

            [65, 52],

            [58, 63],

            [48, 67],

            [36, 62],

            [29, 51]

        ], C.wine);

        polygon(g, [

            [31, 37],

            [40, 43],

            [47, 32],

            [56, 43],

            [64, 37],

            [61, 52],

            [55, 61],

            [48, 63],

            [38, 59],

            [33, 50]

        ], C.pink);

        polygon(g, [

            [47, 32],

            [55, 43],

            [54, 56],

            [48, 63],

            [42, 55],

            [40, 43]

        ], C.rose);

        line(g, 43, 42, 46, 54, C.lightPink);

        line(g, 33, 40, 36, 49, C.white);

    }


    /* ======================================
       09. FRESA SILVESTRE
    ====================================== */

    function drawStrawberry(g) {

        /* SILUETA */

        polygon(g, [

            [48, 36],

            [32, 31],

            [23, 42],

            [25, 58],

            [35, 76],

            [48, 89],

            [61, 76],

            [71, 58],

            [73, 42],

            [64, 31]

        ], C.burgundy);

        polygon(g, [

            [48, 40],

            [33, 35],

            [27, 44],

            [29, 58],

            [39, 75],

            [48, 84],

            [57, 75],

            [67, 57],

            [69, 44],

            [63, 35]

        ], "#b65368");

        ellipse(g, 36, 47, 6, 9, C.rose);

        ellipse(g, 33, 43, 3, 5, C.pink);

        /* SEMILLAS */

        const seeds = [

            [36, 45], [49, 44], [60, 46],

            [30, 56], [42, 55], [55, 57],

            [64, 57], [37, 66], [49, 66],

            [58, 69], [44, 76], [51, 79]

        ];

        seeds.forEach(([x, y]) => {

            rect(g, x, y, 2, 3, C.wine);

            rect(g, x, y, 1, 2, C.lightGold);

        });

        /* HOJAS SUPERIORES */

        polygon(g, [

            [48, 37],

            [29, 29],

            [38, 42],

            [48, 38],

            [59, 43],

            [68, 29],

            [53, 33],

            [48, 25],

            [43, 33]

        ], C.darkOlive);

        leaf(g, 47, 36, -1, .9);

        leaf(g, 49, 36, 1, .9);

        line(g, 48, 32, 52, 23, C.olive);

        sparkle(g, 70, 76, C.lightGold);

    }


    /* ======================================
       10. CEREZAS DULCES
    ====================================== */

    function drawCherries(g) {

        /* TALLOS */

        line(g, 35, 61, 40, 42, C.darkOlive);

        line(g, 40, 42, 49, 27, C.darkOlive);

        line(g, 62, 65, 56, 42, C.olive);

        line(g, 56, 42, 49, 27, C.olive);

        leaf(g, 49, 30, 1, 1.4);

        leaf(g, 48, 32, -1, 1.2);

        /* PRIMERA CEREZA */

        ellipse(g, 35, 70, 17, 18, C.chocolate);

        ellipse(g, 35, 68, 15, 16, C.burgundy);

        ellipse(g, 31, 64, 9, 10, C.wine);

        ellipse(g, 29, 61, 4, 5, C.rose);

        rect(g, 27, 59, 3, 2, C.lightPink);

        /* SEGUNDA CEREZA */

        ellipse(g, 61, 75, 17, 17, C.chocolate);

        ellipse(g, 61, 73, 15, 15, C.burgundy);

        ellipse(g, 56, 68, 9, 9, C.wine);

        ellipse(g, 54, 66, 4, 5, C.rose);

        rect(g, 52, 64, 3, 2, C.lightPink);

        sparkle(g, 73, 52, C.lightGold);

    }


    /* ======================================
       11. SETITA DEL BOSQUE
    ====================================== */

    function drawMushroom(g) {

        /* PEQUEÑO TERRENO */

        ellipse(g, 48, 94, 26, 5, C.beige);

        ellipse(g, 48, 92, 23, 4, C.olive);

        /* TALLO */

        polygon(g, [

            [40, 53],

            [56, 53],

            [54, 72],

            [60, 88],

            [55, 93],

            [41, 93],

            [36, 88],

            [42, 72]

        ], C.brown);

        polygon(g, [

            [43, 57],

            [53, 57],

            [51, 73],

            [56, 88],

            [52, 90],

            [43, 90],

            [40, 87],

            [45, 72]

        ], C.cream);

        rect(g, 45, 68, 3, 18, C.ivory);

        /* SOMBRERO */

        ellipse(g, 48, 56, 27, 9, C.chocolate);

        ellipse(g, 48, 54, 24, 6, C.beige);

        polygon(g, [

            [21, 53],

            [25, 42],

            [35, 31],

            [48, 27],

            [61, 31],

            [71, 42],

            [75, 53],

            [62, 58],

            [34, 58]

        ], C.chocolate);

        polygon(g, [

            [25, 51],

            [29, 42],

            [38, 34],

            [48, 30],

            [59, 34],

            [68, 43],

            [71, 51],

            [61, 55],

            [35, 55]

        ], C.brown);

        ellipse(g, 42, 40, 11, 6, "#b88a72");

        /* MANCHITAS */

        ellipse(g, 38, 39, 5, 4, C.cream);

        ellipse(g, 55, 37, 4, 3, C.ivory);

        ellipse(g, 61, 48, 5, 3, C.cream);

        ellipse(g, 31, 49, 3, 2, C.ivory);

        ellipse(g, 46, 51, 4, 2, C.cream);

        /* HIERBITAS */

        line(g, 26, 93, 22, 85, C.darkOlive);

        line(g, 26, 93, 29, 83, C.olive);

        line(g, 68, 93, 65, 85, C.darkOlive);

        line(g, 68, 93, 73, 84, C.olive);

        sparkle(g, 25, 69, C.lightGold);

    }


    /* ======================================
       12. HELECHO BOTÁNICO
    ====================================== */

    function drawFern(g) {

        /* TALLO CENTRAL */

        line(g, 46, 95, 48, 27, C.darkOlive);

        line(g, 47, 94, 49, 30, C.olive);

        /* HOJAS DE TAMAÑO PROGRESIVO */

        for (let i = 0; i < 7; i++) {

            const y = 42 + i * 7;

            const size = .65 + i * .15;

            leaf(g, 48, y, -1, size);

            leaf(g, 49, y + 3, 1, size);

        }

        leaf(g, 48, 39, -1, .6);

        leaf(g, 48, 35, 1, .5);

        /* PEQUEÑAS RAMAS */

        line(g, 46, 92, 30, 75, C.olive);

        leaf(g, 38, 84, -1, .8);

        leaf(g, 33, 78, -1, .7);

        line(g, 48, 94, 64, 78, C.darkOlive);

        leaf(g, 57, 86, 1, .8);

        leaf(g, 62, 80, 1, .7);

        sparkle(g, 68, 36, C.lightGold);

        sparkle(g, 28, 59, C.lightGold);

    }


    /* ======================================
       13. MOÑITO DE SEDA
    ====================================== */

    function drawBow(g) {

        /* CINTAS INFERIORES */

        polygon(g, [

            [43, 58],

            [52, 63],

            [40, 94],

            [34, 84],

            [24, 86]

        ], C.wine);

        polygon(g, [

            [45, 63],

            [49, 65],

            [39, 88],

            [35, 80],

            [30, 82]

        ], C.rose);

        polygon(g, [

            [45, 62],

            [54, 58],

            [72, 86],

            [62, 84],

            [56, 94]

        ], C.wine);

        polygon(g, [

            [49, 65],

            [53, 63],

            [66, 82],

            [61, 80],

            [56, 88]

        ], C.pink);

        /* LAZO IZQUIERDO */

        polygon(g, [

            [47, 51],

            [32, 38],

            [21, 34],

            [19, 44],

            [21, 63],

            [29, 68],

            [47, 59]

        ], C.wine);

        polygon(g, [

            [43, 52],

            [31, 42],

            [24, 38],

            [23, 46],

            [25, 61],

            [30, 64],

            [43, 57]

        ], C.rose);

        /* LAZO DERECHO */

        polygon(g, [

            [49, 51],

            [64, 38],

            [75, 34],

            [77, 44],

            [75, 63],

            [67, 68],

            [49, 59]

        ], C.wine);

        polygon(g, [

            [53, 52],

            [65, 42],

            [72, 38],

            [73, 46],

            [71, 61],

            [66, 64],

            [53, 57]

        ], C.pink);

        /* PLIEGUES DE SEDA */

        line(g, 27, 43, 43, 53, C.lightPink);

        line(g, 27, 59, 43, 56, C.wine);

        line(g, 69, 43, 53, 53, C.lightPink);

        line(g, 69, 59, 53, 56, C.rose);

        /* NUDO */

        rect(g, 42, 48, 12, 15, C.wine);

        rect(g, 44, 50, 8, 11, C.rose);

        rect(g, 45, 51, 3, 8, C.lightPink);

        rect(g, 51, 53, 2, 7, C.burgundy);

        sparkle(g, 30, 29, C.lightGold);

        sparkle(g, 68, 96, C.lightGold);

    }


    /* ======================================
       14. LLAVE DEL JARDÍN SECRETO
    ====================================== */

    function drawKey(g) {

        /* CABEZA ORNAMENTAL */

        ellipse(g, 48, 42, 19, 19, C.darkGold);

        ellipse(g, 48, 41, 16, 16, C.gold);

        ellipse(g, 48, 41, 12, 12, C.lightGold);

        ellipse(g, 48, 41, 8, 8, C.ivory);

        ellipse(g, 48, 41, 5, 5, C.darkGold);

        heart(g, 48, 40, 4, C.burgundy);

        /* ORNAMENTOS DE LA LLAVE */

        ellipse(g, 48, 25, 6, 5, C.darkGold);

        ellipse(g, 48, 24, 4, 3, C.lightGold);

        ellipse(g, 31, 41, 5, 6, C.darkGold);

        ellipse(g, 31, 40, 3, 4, C.gold);

        ellipse(g, 65, 41, 5, 6, C.darkGold);

        ellipse(g, 65, 40, 3, 4, C.gold);

        /* CUELLO */

        rect(g, 41, 57, 14, 6, C.darkGold);

        rect(g, 43, 58, 10, 3, C.lightGold);

        /* CUERPO */

        rect(g, 44, 63, 8, 30, C.darkGold);

        rect(g, 46, 64, 4, 28, C.gold);

        rect(g, 46, 64, 1, 28, C.lightGold);

        /* DIENTES */

        rect(g, 50, 77, 13, 7, C.darkGold);

        rect(g, 52, 78, 9, 3, C.gold);

        rect(g, 58, 81, 5, 9, C.darkGold);

        rect(g, 59, 82, 2, 6, C.lightGold);

        rect(g, 50, 89, 8, 5, C.darkGold);

        rect(g, 51, 90, 5, 2, C.gold);

        /* BRILLOS */

        rect(g, 37, 32, 5, 2, C.white);

        sparkle(g, 67, 62, C.gold);

        sparkle(g, 29, 78, C.lightGold);

    }


    /* ======================================
       15. CORAZÓN DE TERCIOPELO
    ====================================== */

    function drawForeverHeart(g) {

        /* SOMBRA Y MARCO DORADO */

        heart(g, 48, 60, 29, C.chocolate);

        heart(g, 48, 58, 27, C.darkGold);

        heart(g, 48, 57, 25, C.lightGold);

        heart(g, 48, 57, 22, C.burgundy);

        heart(g, 48, 55, 19, C.wine);

        /* REFLEJOS DE TERCIOPELO */

        ellipse(g, 36, 45, 8, 6, C.rose);

        ellipse(g, 33, 42, 4, 2, C.pink);

        rect(g, 31, 40, 3, 1, C.lightPink);

        /* BORDADO DORADO */

        for (let i = 0; i < 5; i++) {

            rect(

                g,

                27 + i * 4,

                61 + i * 4,

                2,

                2,

                C.gold

            );

            rect(

                g,

                67 - i * 4,

                61 + i * 4,

                2,

                2,

                C.gold

            );

        }

        /* PEQUEÑA ROSA CENTRAL */

        ellipse(g, 48, 58, 10, 10, C.burgundy);

        tinyRose(g, 48, 57);

        leaf(g, 45, 63, -1, .6);

        leaf(g, 51, 63, 1, .6);

        sparkle(g, 25, 28, C.lightGold);

        sparkle(g, 72, 84, C.lightGold);

    }


    /* ======================================
       COLECCIÓN DE ILUSTRACIONES
    ====================================== */

    const ARTWORKS = {

        "rose-butterfly": g => {

            drawButterfly(

                g,

                C.rose,

                C.lightPink,

                C.wine,

                C.cream

            );

        },

        "burgundy-butterfly": g => {

            drawButterfly(

                g,

                C.burgundy,

                C.wine,

                C.chocolate,

                C.gold

            );

        },

        "ivory-butterfly": g => {

            drawButterfly(

                g,

                C.cream,

                C.white,

                C.brown,

                C.gold

            );

        },

        "golden-butterfly": g => {

            drawButterfly(

                g,

                C.gold,

                C.lightGold,

                C.darkGold,

                C.ivory

            );

        },

        rose: drawRose,

        lavender: drawLavender,

        hydrangea: drawHydrangea,

        tulip: drawTulip,

        strawberry: drawStrawberry,

        cherries: drawCherries,

        mushroom: drawMushroom,

        leaves: drawFern,

        bow: drawBow,

        key: drawKey,

        heart: drawForeverHeart

    };


    /* ======================================
       CREAR CARA FRONTAL
    ====================================== */

    function createFront(artworkId) {

        const g = PixelEngine.create(

            WIDTH,

            HEIGHT,

            { resolution: 2 }

        );

        drawFrame(g);

        const draw = ARTWORKS[artworkId];

        if (typeof draw === "function") {

            draw(g);

        } else {

            if(artworkId.startsWith("new-card-")){const i=Number(artworkId.split("-").pop());g.ctx.save();g.ctx.font="36px serif";g.ctx.textAlign="center";g.ctx.fillStyle="#591d35";g.ctx.fillText(["♛","☾","★","♧","◆","♨","◎","♜","▤","☀","☁","✦"][i],48,75);g.ctx.restore();}else heart(g, 48, 61, 16, C.rose);

        }

        g.canvas.className = "memory-card-art";

        return g.canvas;

    }


    /* ======================================
       REVERSO DE LAS CARTAS

       TERCIOPELO BORGOÑA
       MARCO DORADO
       MARIPOSA CENTRAL
       ROSAS Y ENREDADERAS
    ====================================== */

    function createBack() {

        const g = PixelEngine.create(

            WIDTH,

            HEIGHT,

            { resolution: 2 }

        );

        g.clear(C.chocolate);

        rect(g, 2, 2, 92, 124, C.gold);

        rect(g, 4, 4, 88, 120, C.lightGold);

        rect(g, 6, 6, 84, 116, C.burgundy);

        /* TERCIOPELO RAYADO */

        for (let x = 8; x < 90; x += 8) {

            rect(g, x, 7, 3, 114, C.wine);

        }

        /* PATRÓN DE ROMBOS */

        for (let y = 17; y < 118; y += 14) {

            for (let x = 14; x < 86; x += 14) {

                polygon(g, [

                    [x, y - 3],

                    [x + 2, y],

                    [x, y + 3],

                    [x - 2, y]

                ], "#a35f76");

            }

        }

        /* MARCO INTERIOR */

        rect(g, 10, 10, 76, 1, C.lightGold);

        rect(g, 10, 117, 76, 1, C.lightGold);

        rect(g, 10, 10, 1, 108, C.lightGold);

        rect(g, 85, 10, 1, 108, C.lightGold);

        corner(g, 13, 13, 1, 1, C.gold);

        corner(g, 82, 13, -1, 1, C.gold);

        corner(g, 13, 114, 1, -1, C.gold);

        corner(g, 82, 114, -1, -1, C.gold);

        /* ENREDADERAS LATERALES */

        for (let y = 25; y <= 105; y += 12) {

            line(g, 17, y, 17, y + 10, C.gold);

            line(g, 79, y, 79, y + 10, C.gold);

            ellipse(g, 19, y, 3, 5, C.gold);

            ellipse(g, 77, y, 3, 5, C.gold);

            ellipse(g, 19, y - 1, 1, 3, C.lightGold);

            ellipse(g, 77, y - 1, 1, 3, C.lightGold);

        }

        /* MEDALLÓN */

        ellipse(g, 48, 63, 29, 37, C.darkGold);

        ellipse(g, 48, 63, 27, 35, C.lightGold);

        ellipse(g, 48, 63, 25, 33, C.wine);

        ellipse(g, 48, 63, 23, 31, C.burgundy);

        /* MARIPOSA DORADA */

        for (const side of [-1, 1]) {

            polygon(g, [

                [48, 63],

                [48 + side * 7, 47],

                [48 + side * 17, 43],

                [48 + side * 21, 49],

                [48 + side * 18, 58],

                [48 + side * 8, 65]

            ], C.gold);

            polygon(g, [

                [48 + side * 3, 61],

                [48 + side * 9, 49],

                [48 + side * 16, 46],

                [48 + side * 18, 50],

                [48 + side * 15, 56]

            ], C.lightGold);

            polygon(g, [

                [48, 64],

                [48 + side * 13, 64],

                [48 + side * 18, 73],

                [48 + side * 13, 81],

                [48 + side * 6, 78]

            ], C.gold);

            ellipse(

                g,

                48 + side * 11,

                72,

                4,

                5,

                C.lightGold

            );

            line(

                g,

                48,

                53,

                48 + side * 5,

                43,

                C.lightGold

            );

            ellipse(

                g,

                48 + side * 5,

                42,

                2,

                2,

                C.gold

            );

        }

        ellipse(g, 48, 64, 2, 14, C.darkGold);

        ellipse(g, 48, 51, 3, 4, C.lightGold);

        /* ROSAS SUPERIOR E INFERIOR */

        tinyRose(g, 48, 20);

        tinyRose(g, 48, 107);

        /* CORAZONES Y BRILLOS */

        heart(g, 48, 35, 4, C.lightGold);

        heart(g, 48, 91, 4, C.lightGold);

        sparkle(g, 28, 30, C.lightGold);

        sparkle(g, 68, 30, C.lightGold);

        sparkle(g, 28, 96, C.lightGold);

        sparkle(g, 68, 96, C.lightGold);

        g.canvas.className = "memory-card-back";

        return g.canvas;

    }


    /* ======================================
       MARIPOSA ANIMADA PARA EL JARDÍN
    ====================================== */

    function drawFlyingButterfly(

        g,

        x,

        y,

        time = 0,

        theme = "rose",

        scale = 1

    ) {

        const themes = {

            rose: {

                base: C.rose,

                light: C.lightPink,

                dark: C.wine

            },

            burgundy: {

                base: C.burgundy,

                light: C.rose,

                dark: C.chocolate

            },

            ivory: {

                base: C.cream,

                light: C.white,

                dark: C.gold

            },

            golden: {

                base: C.gold,

                light: C.lightGold,

                dark: C.darkGold

            },

            lavender: {

                base: C.lavender,

                light: C.lightLavender,

                dark: C.purple

            }

        };

        const colors = themes[theme] || themes.rose;

        const flap =

            .25 + Math.abs(Math.sin(time * 8)) * .75;

        const wing = Math.max(

            1,

            Math.round(8 * scale * flap)

        );

        const height = Math.max(

            1,

            Math.round(6 * scale)

        );

        const floatingY =

            y + Math.sin(time * 2) * 3;

        for (const side of [-1, 1]) {

            ellipse(

                g,

                x + side * wing * .7,

                floatingY - 2 * scale,

                wing,

                height,

                colors.dark

            );

            ellipse(

                g,

                x + side * wing * .7,

                floatingY - 3 * scale,

                Math.max(1, wing - 1),

                Math.max(1, height - 1),

                colors.base

            );

            ellipse(

                g,

                x + side * wing * .8,

                floatingY - 4 * scale,

                Math.max(1, wing * .4),

                Math.max(1, height * .4),

                colors.light

            );

            ellipse(

                g,

                x + side * wing * .5,

                floatingY + 4 * scale,

                Math.max(1, wing * .65),

                Math.max(1, height * .65),

                colors.dark

            );

            ellipse(

                g,

                x + side * wing * .5,

                floatingY + 4 * scale,

                Math.max(1, wing * .45),

                Math.max(1, height * .45),

                colors.base

            );

        }

        ellipse(

            g,

            x,

            floatingY,

            Math.max(1, scale),

            Math.max(1, 6 * scale),

            C.chocolate

        );

        line(

            g,

            x,

            floatingY - 5 * scale,

            x - 3 * scale,

            floatingY - 9 * scale,

            C.chocolate

        );

        line(

            g,

            x,

            floatingY - 5 * scale,

            x + 3 * scale,

            floatingY - 9 * scale,

            C.chocolate

        );

    }


    /* ======================================
       DECORACIONES DESBLOQUEABLES
    ====================================== */

    function drawRosePlanter(g, x, y, scale = 1) {

        ellipse(

            g,

            x,

            y + 3 * scale,

            21 * scale,

            5 * scale,

            C.chocolate

        );

        polygon(g, [

            [x - 18 * scale, y - 23 * scale],

            [x + 18 * scale, y - 23 * scale],

            [x + 13 * scale, y],

            [x - 13 * scale, y]

        ], C.brown);

        polygon(g, [

            [x - 15 * scale, y - 20 * scale],

            [x + 15 * scale, y - 20 * scale],

            [x + 11 * scale, y - 3 * scale],

            [x - 11 * scale, y - 3 * scale]

        ], C.cream);

        rect(

            g,

            x - 19 * scale,

            y - 26 * scale,

            38 * scale,

            6 * scale,

            C.gold

        );

        for (let i = -1; i <= 1; i++) {

            const px = x + i * 11 * scale;

            line(

                g,

                px,

                y - 24 * scale,

                px,

                y - 43 * scale,

                C.darkOlive

            );

            leaf(

                g,

                px,

                y - 30 * scale,

                i === -1 ? -1 : 1,

                .6 * scale

            );

            ellipse(

                g,

                px,

                y - 44 * scale,

                8 * scale,

                7 * scale,

                C.wine

            );

            ellipse(

                g,

                px - 2 * scale,

                y - 45 * scale,

                5 * scale,

                5 * scale,

                C.rose

            );

            ellipse(

                g,

                px + 2 * scale,

                y - 43 * scale,

                4 * scale,

                4 * scale,

                C.pink

            );

        }

    }


    function drawButterflyLantern(g, x, y, scale = 1) {

        /* BASE */

        rect(

            g,

            x - 15 * scale,

            y - 5 * scale,

            30 * scale,

            5 * scale,

            C.chocolate

        );

        rect(

            g,

            x - 12 * scale,

            y - 8 * scale,

            24 * scale,

            4 * scale,

            C.gold

        );

        /* ESTRUCTURA */

        rect(

            g,

            x - 12 * scale,

            y - 37 * scale,

            24 * scale,

            30 * scale,

            C.darkGold

        );

        rect(

            g,

            x - 9 * scale,

            y - 34 * scale,

            18 * scale,

            24 * scale,

            "#f8dda0"

        );

        ellipse(

            g,

            x,

            y - 19 * scale,

            5 * scale,

            9 * scale,

            C.ivory

        );

        /* DIVISIONES DEL CRISTAL */

        rect(

            g,

            x - 1 * scale,

            y - 34 * scale,

            2 * scale,

            24 * scale,

            C.gold

        );

        /* TECHO */

        polygon(g, [

            [x - 16 * scale, y - 37 * scale],

            [x, y - 49 * scale],

            [x + 16 * scale, y - 37 * scale]

        ], C.chocolate);

        polygon(g, [

            [x - 12 * scale, y - 39 * scale],

            [x, y - 46 * scale],

            [x + 12 * scale, y - 39 * scale]

        ], C.gold);

        ellipse(

            g,

            x,

            y - 51 * scale,

            4 * scale,

            5 * scale,

            C.darkGold

        );

        ellipse(

            g,

            x,

            y - 51 * scale,

            2 * scale,

            3 * scale,

            C.cream

        );

        /* MARIPOSITA DECORATIVA */

        ellipse(

            g,

            x - 4 * scale,

            y - 24 * scale,

            4 * scale,

            5 * scale,

            C.rose

        );

        ellipse(

            g,

            x + 4 * scale,

            y - 24 * scale,

            4 * scale,

            5 * scale,

            C.rose

        );

        rect(

            g,

            x,

            y - 28 * scale,

            scale,

            9 * scale,

            C.burgundy

        );

    }


    function drawFlowerArch(g, x, y, scale = 1) {

        const width = 48 * scale;

        const height = 66 * scale;

        /* COLUMNAS */

        rect(

            g,

            x - width / 2,

            y - height + 20 * scale,

            5 * scale,

            height - 20 * scale,

            C.brown

        );

        rect(

            g,

            x + width / 2 - 5 * scale,

            y - height + 20 * scale,

            5 * scale,

            height - 20 * scale,

            C.brown

        );

        /* ARCO SUPERIOR */

        for (let i = 0; i <= 30; i++) {

            const angle = Math.PI * i / 30;

            const px =

                x + Math.cos(angle) * width / 2;

            const py =

                y - height + 20 * scale -

                Math.sin(angle) * 22 * scale;

            ellipse(

                g,

                px,

                py,

                4 * scale,

                4 * scale,

                C.brown

            );

            if (i % 3 === 0) {

                ellipse(

                    g,

                    px,

                    py,

                    7 * scale,

                    6 * scale,

                    C.darkOlive

                );

                ellipse(

                    g,

                    px,

                    py,

                    5 * scale,

                    5 * scale,

                    i % 2 === 0

                        ? C.rose

                        : C.pink

                );

                ellipse(

                    g,

                    px,

                    py,

                    2 * scale,

                    2 * scale,

                    C.wine

                );

            }

        }

        /* ENREDADERAS */

        for (const side of [-1, 1]) {

            for (let i = 0; i < 5; i++) {

                const px =

                    x + side * (width / 2 - 2 * scale);

                const py = y - 8 * scale - i * 9 * scale;

                ellipse(

                    g,

                    px,

                    py,

                    6 * scale,

                    5 * scale,

                    C.olive

                );

                ellipse(

                    g,

                    px,

                    py - 2 * scale,

                    4 * scale,

                    4 * scale,

                    C.pink

                );

                ellipse(

                    g,

                    px,

                    py - 2 * scale,

                    2 * scale,

                    2 * scale,

                    C.rose

                );

            }

        }

    }


    /* ======================================
       VISTA PREVIA DE RECOMPENSAS
    ====================================== */

    function createReward(rewardId) {

        const g = PixelEngine.create(

            96,

            96,

            { resolution: 2 }

        );

        g.clear(C.cream);

        rect(g, 2, 2, 92, 92, C.gold);

        rect(g, 4, 4, 88, 88, C.ivory);

        ellipse(g, 48, 48, 39, 39, C.paper);

        if (rewardId === "rose-planter") {

            drawRosePlanter(g, 48, 76, 1.2);

        } else if (rewardId === "butterfly-lantern") {

            drawButterflyLantern(g, 48, 78, 1.2);

        } else if (rewardId === "enchanted-flower-arch") {

            drawFlowerArch(g, 48, 82, 1);

        }

        sparkle(g, 15, 20, C.lightGold);

        sparkle(g, 80, 20, C.lightGold);

        g.canvas.className = "memory-reward-art";

        return g.canvas;

    }


    /* ======================================
       API PÚBLICA
    ====================================== */

    return {

        WIDTH,

        HEIGHT,

        createFront,

        createBack,

        createReward,

        drawFlyingButterfly,

        drawRosePlanter,

        drawButterflyLantern,

        drawFlowerArch

    };

})();