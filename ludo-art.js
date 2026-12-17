/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   SWEET ROYAL LUDO
   VINTAGE PIXEL ART
========================================== */

const LudoArt = (() => {

    const SIZE = 600;
    const CELL = 36;
    const MARGIN = 30;

    const C = {
        cream: "#f1e3ce",
        ivory: "#fff4e5",
        beige: "#d9c5ab",
        rose: "#c18d9a",
        pink: "#dfb4bb",
        burgundy: "#591d35",
        wine: "#81445a",
        chocolate: "#49302b",
        dark: "#261c22",
        wood: "#88634f",
        gold: "#b49a68",
        lightGold: "#e4cea0",
        olive: "#788064",
        green: "#a0a58b",
        shadow: "#c4a78f",
        white: "#fffaf0"
    };

    const TEAMS = {

        rose: {
            base: "#c18d9a",
            light: "#f2cbd2",
            middle: "#dfb4bb",
            dark: "#965568",
            wrapper: "#81445a",
            decoration: "bow"
        },

        burgundy: {
            base: "#591d35",
            light: "#c18d9a",
            middle: "#a45b70",
            dark: "#361421",
            wrapper: "#49302b",
            decoration: "cherry"
        },

        vanilla: {
            base: "#e4cea0",
            light: "#fffaf0",
            middle: "#f1e3ce",
            dark: "#b49a68",
            wrapper: "#b49a68",
            decoration: "pearl"
        },

        chocolate: {
            base: "#69483c",
            light: "#bd9076",
            middle: "#9c6d59",
            dark: "#49302b",
            wrapper: "#361421",
            decoration: "heart"
        }

    };

    /* ======================================
       CAMINO PRINCIPAL

       52 CASILLAS
    ====================================== */

    const TRACK = [

        [6,1], [6,2], [6,3], [6,4], [6,5],

        [5,6], [4,6], [3,6], [2,6], [1,6],
        [0,6], [0,7], [0,8],

        [1,8], [2,8], [3,8], [4,8], [5,8],

        [6,9], [6,10], [6,11], [6,12],
        [6,13], [6,14], [7,14], [8,14],

        [8,13], [8,12], [8,11], [8,10], [8,9],

        [9,8], [10,8], [11,8], [12,8],
        [13,8], [14,8], [14,7], [14,6],

        [13,6], [12,6], [11,6], [10,6], [9,6],

        [8,5], [8,4], [8,3], [8,2],
        [8,1], [8,0], [7,0], [6,0]

    ];

    const SAFE = [

        0, 8, 13, 21,

        26, 34, 39, 47

    ];

    const STARTS = {

        rose: 0,

        vanilla: 13,

        burgundy: 26,

        chocolate: 39

    };

    const HOME_PATHS = {

        rose: [
            [7,1], [7,2], [7,3],
            [7,4], [7,5]
        ],

        vanilla: [
            [1,7], [2,7], [3,7],
            [4,7], [5,7]
        ],

        burgundy: [
            [7,13], [7,12], [7,11],
            [7,10], [7,9]
        ],

        chocolate: [
            [13,7], [12,7], [11,7],
            [10,7], [9,7]
        ]

    };

    const HOME_AREAS = {

        rose: {
            row: 0,
            col: 0
        },

        vanilla: {
            row: 0,
            col: 9
        },

        burgundy: {
            row: 9,
            col: 9
        },

        chocolate: {
            row: 9,
            col: 0
        }

    };

    const FINISH_AREAS = {

        rose: [7,6],

        vanilla: [6,7],

        burgundy: [7,8],

        chocolate: [8,7]

    };

    /* ======================================
       UTILIDADES
    ====================================== */

    function point(row, col) {

        return {

            x: MARGIN + col * CELL + CELL / 2,

            y: MARGIN + row * CELL + CELL / 2

        };

    }

    function rectangle(g, x, y, w, h, color) {

        g.rect(

            Math.round(x),

            Math.round(y),

            Math.round(w),

            Math.round(h),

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

    /* ======================================
       CORAZÓN PIXEL ART
    ====================================== */

    function heart(g, x, y, size, color) {

        const pixels = [

            "0110110",
            "1111111",
            "1111111",
            "0111110",
            "0011100",
            "0001000"

        ];

        const scale = Math.max(

            1,

            Math.round(size / 7)

        );

        pixels.forEach((row, py) => {

            [...row].forEach((pixel, px) => {

                if (pixel === "1") {

                    rectangle(

                        g,

                        x + px * scale - 3 * scale,

                        y + py * scale - 3 * scale,

                        scale,

                        scale,

                        color

                    );

                }

            });

        });

    }

    /* ======================================
       ESTRELLITAS
    ====================================== */

    function sparkle(g, x, y, color) {

        rectangle(g, x - 1, y - 4, 3, 9, color);

        rectangle(g, x - 4, y - 1, 9, 3, color);

        rectangle(g, x - 1, y - 1, 3, 3, C.white);

    }

    /* ======================================
       FLORES VINTAGE
    ====================================== */

    function flower(g, x, y, color) {

        ellipse(g, x - 4, y, 4, 3, color);

        ellipse(g, x + 4, y, 4, 3, color);

        ellipse(g, x, y - 4, 3, 4, color);

        ellipse(g, x, y + 4, 3, 4, color);

        ellipse(g, x, y, 3, 3, C.gold);

        rectangle(g, x, y - 1, 2, 2, C.lightGold);

    }

    /* ======================================
       HOJITAS
    ====================================== */

    function leaf(g, x, y, direction = 1) {

        ellipse(g, x, y, 5, 3, C.olive);

        line(

            g,

            x - 4 * direction,

            y + 2,

            x + 4 * direction,

            y - 2,

            C.green

        );

    }

    /* ======================================
       MOÑITO DE AZÚCAR
    ====================================== */

    function bow(g, x, y, scale = 1) {

        ellipse(

            g, x - 5 * scale, y,

            5 * scale, 4 * scale,

            C.burgundy

        );

        ellipse(

            g, x + 5 * scale, y,

            5 * scale, 4 * scale,

            C.burgundy

        );

        ellipse(

            g, x - 5 * scale, y - scale,

            3 * scale, 2 * scale,

            C.rose

        );

        ellipse(

            g, x + 5 * scale, y - scale,

            3 * scale, 2 * scale,

            C.rose

        );

        rectangle(

            g, x - scale, y - scale,

            3 * scale, 3 * scale,

            C.pink

        );

        line(

            g, x - 2 * scale, y + 2 * scale,

            x - 5 * scale, y + 6 * scale,

            C.burgundy

        );

        line(

            g, x + 2 * scale, y + 2 * scale,

            x + 5 * scale, y + 6 * scale,

            C.burgundy

        );

    }

    /* ======================================
       CEREZA
    ====================================== */

    function cherry(g, x, y, scale = 1) {

        line(

            g, x, y,

            x + 3 * scale,

            y - 8 * scale,

            C.olive

        );

        line(

            g, x + 3 * scale,

            y - 8 * scale,

            x + 7 * scale,

            y - 10 * scale,

            C.olive

        );

        ellipse(

            g, x + 6 * scale,

            y - 9 * scale,

            4 * scale,

            2 * scale,

            C.green

        );

        ellipse(

            g, x, y,

            5 * scale,

            5 * scale,

            C.burgundy

        );

        ellipse(

            g, x - scale,

            y - scale,

            3 * scale,

            3 * scale,

            "#a44e64"

        );

        rectangle(

            g, x - 2 * scale,

            y - 3 * scale,

            2 * scale,

            2 * scale,

            C.pink

        );

    }

    /* ======================================
       MACARONS
    ====================================== */

    function macaron(

        g, x, y,

        color = C.pink,

        size = 1

    ) {

        ellipse(

            g, x + 1, y + 5 * size,

            12 * size, 5 * size,

            C.shadow

        );

        ellipse(

            g, x, y + 3 * size,

            12 * size, 6 * size,

            C.wood

        );

        ellipse(

            g, x, y + 2 * size,

            11 * size, 5 * size,

            color

        );

        rectangle(

            g, x - 10 * size,

            y - size,

            20 * size,

            4 * size,

            C.ivory

        );

        ellipse(

            g, x, y - 4 * size,

            12 * size, 7 * size,

            C.wood

        );

        ellipse(

            g, x, y - 5 * size,

            11 * size, 6 * size,

            color

        );

        ellipse(

            g, x - 2 * size,

            y - 7 * size,

            7 * size, 2 * size,

            C.ivory

        );

        for (let i = -8; i <= 8; i += 4) {

            rectangle(

                g, x + i * size,

                y,

                size,

                size,

                C.shadow

            );

        }

    }

    /* ======================================
       PASTELITOS — FICHAS
    ====================================== */

    function drawCupcake(

        g, x, y,

        team = "rose",

        scale = 1

    ) {

        const p = TEAMS[team] || TEAMS.rose;

        /* SOMBRA */

        ellipse(

            g, x, y + 15 * scale,

            14 * scale,

            4 * scale,

            "#49302b55"

        );

        /* ENVOLTORIO */

        g.polygon([

            [Math.round(x - 13 * scale),
             Math.round(y + 2 * scale)],

            [Math.round(x + 13 * scale),
             Math.round(y + 2 * scale)],

            [Math.round(x + 9 * scale),
             Math.round(y + 15 * scale)],

            [Math.round(x - 9 * scale),
             Math.round(y + 15 * scale)]

        ], p.dark);

        g.polygon([

            [Math.round(x - 11 * scale),
             Math.round(y + 4 * scale)],

            [Math.round(x + 11 * scale),
             Math.round(y + 4 * scale)],

            [Math.round(x + 7 * scale),
             Math.round(y + 13 * scale)],

            [Math.round(x - 7 * scale),
             Math.round(y + 13 * scale)]

        ], p.wrapper);

        /* PLIEGUES DEL PAPEL */

        for (let i = -8; i <= 8; i += 4) {

            line(

                g,

                x + i * scale,

                y + 5 * scale,

                x + i * .7 * scale,

                y + 12 * scale,

                p.middle

            );

        }

        /* BIZCOCHO */

        ellipse(

            g, x, y + 1 * scale,

            14 * scale,

            6 * scale,

            C.chocolate

        );

        ellipse(

            g, x, y,

            12 * scale,

            5 * scale,

            "#b78361"

        );

        /* CREMA INFERIOR */

        ellipse(

            g, x, y - 4 * scale,

            14 * scale,

            7 * scale,

            p.dark

        );

        ellipse(

            g, x, y - 5 * scale,

            13 * scale,

            6 * scale,

            p.base

        );

        ellipse(

            g, x - 3 * scale,

            y - 7 * scale,

            8 * scale,

            3 * scale,

            p.middle

        );

        /* SEGUNDO NIVEL DE CREMA */

        ellipse(

            g, x + scale,

            y - 11 * scale,

            10 * scale,

            6 * scale,

            p.dark

        );

        ellipse(

            g, x + scale,

            y - 12 * scale,

            9 * scale,

            5 * scale,

            p.middle

        );

        ellipse(

            g, x - 2 * scale,

            y - 14 * scale,

            5 * scale,

            2 * scale,

            p.light

        );

        /* PUNTA DE CREMA */

        ellipse(

            g, x,

            y - 17 * scale,

            5 * scale,

            5 * scale,

            p.base

        );

        ellipse(

            g, x - scale,

            y - 19 * scale,

            3 * scale,

            3 * scale,

            p.light

        );

        /* DETALLES DE AZÚCAR */

        rectangle(

            g, x - 8 * scale,

            y - 5 * scale,

            2 * scale,

            2 * scale,

            C.ivory

        );

        rectangle(

            g, x + 7 * scale,

            y - 7 * scale,

            2 * scale,

            2 * scale,

            C.lightGold

        );

        rectangle(

            g, x - 4 * scale,

            y - 13 * scale,

            scale,

            scale,

            C.white

        );

        /* DECORACIÓN DE CADA EQUIPO */

        if (p.decoration === "bow") {

            bow(

                g,

                x + 3 * scale,

                y - 16 * scale,

                scale * .75

            );

        }

        if (p.decoration === "cherry") {

            cherry(

                g,

                x,

                y - 22 * scale,

                scale * .8

            );

        }

        if (p.decoration === "pearl") {

            ellipse(

                g, x, y - 22 * scale,

                4 * scale, 4 * scale,

                C.gold

            );

            ellipse(

                g, x, y - 23 * scale,

                3 * scale, 3 * scale,

                C.white

            );

            rectangle(

                g, x - scale,

                y - 24 * scale,

                scale, scale,

                "#ffffff"

            );

        }

        if (p.decoration === "heart") {

            heart(

                g,

                x,

                y - 21 * scale,

                7 * scale,

                C.dark

            );

        }

    }

    /* ======================================
       CREAR CANVAS DE UNA FICHA
    ====================================== */

    function createToken(team = "rose") {

        const g = PixelEngine.create(

            64,

            64,

            { resolution: 2 }

        );

        g.ctx.clearRect(0, 0, 64, 64);

        drawCupcake(

            g,

            32,

            36,

            team,

            1.3

        );

        return g.canvas;

    }

    /* ======================================
       TEXTURA DEL TABLERO
    ====================================== */

    function drawBackground(g) {

        g.clear(C.cream);

        rectangle(

            g, 8, 8,

            SIZE - 16,

            SIZE - 16,

            C.chocolate

        );

        rectangle(

            g, 13, 13,

            SIZE - 26,

            SIZE - 26,

            C.gold

        );

        rectangle(

            g, 17, 17,

            SIZE - 34,

            SIZE - 34,

            C.ivory

        );

        rectangle(

            g, 22, 22,

            SIZE - 44,

            SIZE - 44,

            C.beige

        );

        rectangle(

            g, 26, 26,

            SIZE - 52,

            SIZE - 52,

            C.cream

        );

        const random = PixelEngine.seededRandom(1926);

        for (let i = 0; i < 1800; i++) {

            const x = 27 + random() * 546;

            const y = 27 + random() * 546;

            rectangle(

                g,

                x,

                y,

                1,

                1,

                i % 2 === 0

                    ? "#e7d5bd"

                    : "#f8ead6"

            );

        }

        /* ORNAMENTOS DE LAS ESQUINAS */

        [
            [17,17],
            [583,17],
            [17,583],
            [583,583]
        ].forEach(([x,y]) => {

            sparkle(g, x, y, C.lightGold);

        });

    }

    /* ======================================
       CASITAS DE REPOSTERÍA
    ====================================== */

    function drawHome(g, team) {

        const area = HOME_AREAS[team];

        const p = TEAMS[team];

        const x = MARGIN + area.col * CELL;

        const y = MARGIN + area.row * CELL;

        const size = CELL * 6;

        rectangle(

            g, x, y,

            size, size,

            C.chocolate

        );

        rectangle(

            g, x + 2, y + 2,

            size - 4, size - 4,

            C.gold

        );

        rectangle(

            g, x + 6, y + 6,

            size - 12, size - 12,

            p.base

        );

        rectangle(

            g, x + 11, y + 11,

            size - 22, size - 22,

            p.middle

        );

        /* PAPEL TAPIZ A RAYAS */

        for (let i = 15; i < size - 15; i += 16) {

            rectangle(

                g,

                x + i,

                y + 12,

                6,

                size - 24,

                p.light

            );

        }

        /* MARCO INTERIOR */

        rectangle(

            g, x + 26, y + 26,

            size - 52, size - 52,

            C.gold

        );

        rectangle(

            g, x + 30, y + 30,

            size - 60, size - 60,

            C.ivory

        );

        /* BANDEJA CENTRAL */

        ellipse(

            g,

            x + size / 2,

            y + size / 2 + 5,

            73,

            73,

            C.shadow

        );

        ellipse(

            g,

            x + size / 2,

            y + size / 2,

            73,

            73,

            C.gold

        );

        ellipse(

            g,

            x + size / 2,

            y + size / 2,

            68,

            68,

            C.lightGold

        );

        ellipse(

            g,

            x + size / 2,

            y + size / 2,

            64,

            64,

            C.ivory

        );

        /* CUATRO PLATITOS */

        for (let i = 0; i < 4; i++) {

            const pos = getHomePosition(team, i);

            ellipse(

                g,

                pos.x,

                pos.y + 2,

                24,

                24,

                C.shadow

            );

            ellipse(

                g,

                pos.x,

                pos.y,

                24,

                24,

                C.gold

            );

            ellipse(

                g,

                pos.x,

                pos.y,

                21,

                21,

                p.light

            );

            ellipse(

                g,

                pos.x,

                pos.y,

                16,

                16,

                C.ivory

            );

            heart(

                g,

                pos.x,

                pos.y,

                7,

                p.middle

            );

        }

        /* FLORES Y HOJAS */

        const corners = [

            [x + 18, y + 18],

            [x + size - 18, y + 18],

            [x + 18, y + size - 18],

            [x + size - 18, y + size - 18]

        ];

        corners.forEach(([fx, fy]) => {

            leaf(g, fx - 6, fy + 5);

            leaf(g, fx + 6, fy + 5, -1);

            flower(g, fx, fy, p.dark);

        });

        /* MOÑITOS SUPERIOR E INFERIOR */

        bow(

            g,

            x + size / 2,

            y + 17,

            1

        );

        bow(

            g,

            x + size / 2,

            y + size - 17,

            1

        );

    }

    /* ======================================
       POSICIONES DE LAS FICHAS EN CASA
    ====================================== */

    function getHomePosition(team, index) {

        const area = HOME_AREAS[team];

        if (!area) return null;

        const x = MARGIN + area.col * CELL;

        const y = MARGIN + area.row * CELL;

        return {

            x: x + 108 + (index % 2 ? 34 : -34),

            y: y + 108 + (index >= 2 ? 34 : -34)

        };

    }

    /* ======================================
       CASILLAS DEL CAMINO
    ====================================== */

    function drawTrack(g) {

        TRACK.forEach(([row, col], index) => {

            const p = point(row, col);

            const x = p.x - CELL / 2;

            const y = p.y - CELL / 2;

            rectangle(

                g, x, y,

                CELL, CELL,

                C.gold

            );

            rectangle(

                g, x + 1, y + 1,

                CELL - 2, CELL - 2,

                index % 2 === 0

                    ? C.ivory

                    : "#ead7bf"

            );

            const startTeam = Object.keys(STARTS)

                .find(team => STARTS[team] === index);

            if (startTeam) {

                rectangle(

                    g, x + 2, y + 2,

                    CELL - 4, CELL - 4,

                    TEAMS[startTeam].middle

                );

                macaron(

                    g,

                    p.x,

                    p.y,

                    TEAMS[startTeam].base,

                    .85

                );

                sparkle(

                    g,

                    p.x + 11,

                    p.y - 11,

                    C.lightGold

                );

            } else if (SAFE.includes(index)) {

                ellipse(

                    g,

                    p.x,

                    p.y,

                    12,

                    12,

                    C.lightGold

                );

                heart(

                    g,

                    p.x,

                    p.y,

                    14,

                    C.chocolate

                );

                rectangle(

                    g,

                    p.x - 5,

                    p.y - 5,

                    3,

                    2,

                    C.wood

                );

            } else {

                const colors = [

                    C.pink,

                    C.cream,

                    "#c4c6a8",

                    "#d1ad94"

                ];

                macaron(

                    g,

                    p.x,

                    p.y,

                    colors[index % colors.length],

                    .8

                );

            }

        });

    }

    /* ======================================
       CAMINOS HACIA LA META
    ====================================== */

    function drawHomePaths(g) {

        Object.entries(HOME_PATHS)

            .forEach(([team, path]) => {

                const colors = TEAMS[team];

                path.forEach(([row, col], index) => {

                    const p = point(row, col);

                    const x = p.x - CELL / 2;

                    const y = p.y - CELL / 2;

                    rectangle(

                        g, x, y,

                        CELL, CELL,

                        C.gold

                    );

                    rectangle(

                        g, x + 2, y + 2,

                        CELL - 4, CELL - 4,

                        colors.middle

                    );

                    ellipse(

                        g, p.x, p.y,

                        13, 13,

                        colors.light

                    );

                    heart(

                        g,

                        p.x,

                        p.y,

                        index === 4 ? 14 : 7,

                        colors.dark

                    );

                });

            });

    }

    /* ======================================
       TARTA CENTRAL
    ====================================== */

    function drawCake(g, x, y) {

        /* PLATO DORADO */

        ellipse(

            g, x, y + 34,

            48, 13,

            C.chocolate

        );

        ellipse(

            g, x, y + 31,

            48, 12,

            C.gold

        );

        ellipse(

            g, x, y + 28,

            43, 10,

            C.lightGold

        );

        /* PRIMER PISO */

        rectangle(

            g, x - 36, y + 5,

            72, 23,

            C.burgundy

        );

        ellipse(

            g, x, y + 28,

            36, 8,

            C.burgundy

        );

        rectangle(

            g, x - 33, y + 8,

            66, 17,

            C.pink

        );

        ellipse(

            g, x, y + 6,

            36, 9,

            C.ivory

        );

        for (let i = -30; i <= 30; i += 10) {

            ellipse(

                g,

                x + i,

                y + 12,

                5,

                7,

                C.ivory

            );

            ellipse(

                g,

                x + i,

                y + 24,

                4,

                3,

                C.burgundy

            );

        }

        /* SEGUNDO PISO */

        rectangle(

            g, x - 25, y - 17,

            50, 24,

            C.rose

        );

        ellipse(

            g, x, y + 6,

            25, 7,

            C.rose

        );

        rectangle(

            g, x - 22, y - 14,

            44, 17,

            C.cream

        );

        ellipse(

            g, x, y - 17,

            25, 8,

            C.pink

        );

        for (let i = -18; i <= 18; i += 9) {

            ellipse(

                g,

                x + i,

                y - 11,

                4,

                6,

                C.pink

            );

        }

        heart(

            g,

            x,

            y - 3,

            14,

            C.burgundy

        );

        /* TERCER PISO */

        rectangle(

            g, x - 15, y - 36,

            30, 19,

            C.burgundy

        );

        ellipse(

            g, x, y - 17,

            15, 5,

            C.burgundy

        );

        rectangle(

            g, x - 12, y - 33,

            24, 14,

            C.pink

        );

        ellipse(

            g, x, y - 36,

            15, 6,

            C.ivory

        );

        /* DECORACIÓN SUPERIOR */

        cherry(g, x, y - 43, .9);

        bow(g, x, y + 17, .9);

        flower(g, x - 27, y + 25, C.rose);

        flower(g, x + 27, y + 25, C.rose);

        sparkle(g, x - 37, y - 24, C.gold);

        sparkle(g, x + 37, y - 24, C.gold);

    }

    /* ======================================
       CENTRO DEL TABLERO
    ====================================== */

    function drawCenter(g) {

        const x = MARGIN + CELL * 6;

        const y = MARGIN + CELL * 6;

        const size = CELL * 3;

        rectangle(

            g, x, y,

            size, size,

            C.gold

        );

        rectangle(

            g, x + 3, y + 3,

            size - 6, size - 6,

            C.ivory

        );

        Object.entries(FINISH_AREAS)

            .forEach(([team, position]) => {

                const p = point(...position);

                ellipse(

                    g, p.x, p.y,

                    16, 16,

                    TEAMS[team].middle

                );

            });

        drawCake(g, 300, 300);

    }

    /* ======================================
       CREAR TABLERO COMPLETO
    ====================================== */

    function createBoard() {

        const g = PixelEngine.create(

            SIZE,

            SIZE,

            { resolution: 2 }

        );

        drawBackground(g);

        Object.keys(HOME_AREAS)

            .forEach(team => {

                drawHome(g, team);

            });

        drawTrack(g);

        drawHomePaths(g);

        drawCenter(g);

        g.canvas.className = "ludo-board-canvas";

        return g.canvas;

    }

    /* ======================================
       POSICIÓN DE CADA FICHA

       CONECTADA CON EL MOTOR DEL LUDO
    ====================================== */

    function getTokenPosition(

        team,

        position,

        tokenIndex = 0

    ) {

        if (!TEAMS[team]) return null;

        /* DENTRO DE CASA */

        if (position === -1) {

            return getHomePosition(

                team,

                tokenIndex

            );

        }

        /* CAMINO EXTERIOR */

        if (position >= 0 && position < 52) {

            const globalPosition = (

                STARTS[team] + position

            ) % TRACK.length;

            return point(

                ...TRACK[globalPosition]

            );

        }

        /* CAMINO FINAL */

        if (position >= 52 && position <= 56) {

            const index = position - 52;

            return point(

                ...HOME_PATHS[team][index]

            );

        }

        /* META */

        if (position === 57) {

            const p = point(

                ...FINISH_AREAS[team]

            );

            return {

                x: p.x + (tokenIndex % 2 ? 5 : -5),

                y: p.y + (tokenIndex >= 2 ? 5 : -5)

            };

        }

        return null;

    }

    /* ======================================
       DADO CON CORAZONES
    ====================================== */

    function createDice(value = 1) {

        const g = PixelEngine.create(

            80,

            80,

            { resolution: 2 }

        );

        g.ctx.clearRect(0, 0, 80, 80);

        const faces = {

            1: [[40,40]],

            2: [[25,25],[55,55]],

            3: [[25,25],[40,40],[55,55]],

            4: [[25,25],[55,25],
                [25,55],[55,55]],

            5: [[25,25],[55,25],
                [40,40],
                [25,55],[55,55]],

            6: [[25,23],[55,23],
                [25,40],[55,40],
                [25,57],[55,57]]

        };

        /* SOMBRA */

        g.roundedRect(

            9, 12, 64, 64, 10,

            C.chocolate

        );

        /* MARCO */

        g.roundedRect(

            6, 5, 64, 64, 10,

            C.gold

        );

        g.roundedRect(

            9, 8, 58, 58, 8,

            C.ivory

        );

        g.roundedRect(

            13, 12, 50, 50, 6,

            C.cream

        );

        /* BRILLOS */

        rectangle(

            g, 18, 11,

            30, 2,

            C.white

        );

        rectangle(

            g, 11, 19,

            2, 29,

            C.white

        );

        /* CORAZONES */

        const dots = faces[value] || faces[1];

        dots.forEach(([x,y]) => {

            heart(

                g,

                x - 2,

                y - 2,

                14,

                C.burgundy

            );

        });

        g.canvas.className = "ludo-dice-canvas";

        return g.canvas;

    }

    /* ======================================
       API PÚBLICA
    ====================================== */

    return {

        SIZE,

        CELL,

        MARGIN,

        TRACK,

        TEAMS,

        HOME_PATHS,

        createBoard,

        createToken,

        createDice,

        drawCupcake,

        getHomePosition,

        getTokenPosition

    };

})();