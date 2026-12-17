/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   VINTAGE DECORATIONS — HD EDITION 2.0
========================================== */

const VillageDecorations = (() => {

    const colors = {

        grass: "#929B78",
        grassLight: "#A5AE87",
        grassDark: "#788064",

        leaf: "#657252",
        leafLight: "#899573",
        leafDark: "#48583E",

        rose: "#C18D9A",
        pink: "#DFB4BB",
        pinkLight: "#F1D5D8",
        pinkDark: "#A96C80",

        wood: "#88634F",
        woodLight: "#B18B70",
        woodDark: "#49302B",

        cream: "#F1E3CE",
        gold: "#B49A68",
        burgundy: "#591D35"

    };

    /* ======================================
       CÉSPED NATURAL
    ====================================== */

    function grass(g, width, height) {

        const rng = PixelEngine.seededRandom(187);

        g.gradient(
            0, 0,
            width, height,
            "#A0AA83",
            "#89936F"
        );

        /* Variaciones suaves del terreno */

        for (let i = 0; i < 55; i++) {

            g.softShadow(
                rng() * width,
                rng() * height,
                18 + rng() * 45,
                12 + rng() * 25,
                "#657252",
                .07
            );

        }

        /* Textura delicada */

        for (let i = 0; i < width * height / 140; i++) {

            const x = rng() * width;
            const y = rng() * height;

            g.fineRect(
                x, y,
                1 + rng() * 1.5,
                .5,
                rng() > .5
                    ? "#AAB28E"
                    : "#84906E"
            );

        }

        /* Grupos de hierba */

        for (let i = 0; i < 75; i++) {

            grassTuft(
                g,
                Math.round(rng() * width),
                Math.round(rng() * height)
            );

        }

    }

    /* ======================================
       HIERBA
    ====================================== */

    function grassTuft(g, x, y) {

        g.curve(
            x, y,
            x - 1, y - 3,
            x - 3, y - 4,
            "#788064",
            .7
        );

        g.curve(
            x, y,
            x + 1, y - 3,
            x, y - 6,
            "#657252",
            .7
        );

        g.curve(
            x, y,
            x + 2, y - 3,
            x + 4, y - 4,
            "#A5AE87",
            .7
        );

    }

    /* ======================================
       FLORES SILVESTRES
    ====================================== */

    function wildflower(g, x, y, type = "pink") {

        const palettes = {

            pink: ["#B77C8D", "#DFB4BB"],
            white: ["#D9C5AB", "#FFF4E5"],
            rose: ["#98586E", "#C18D9A"],
            yellow: ["#B49A68", "#F1D99B"],
            purple: ["#897B91", "#C8B5D1"]

        };

        const palette = palettes[type] || palettes.pink;

        g.curve(
            x, y,
            x - 1, y - 4,
            x, y - 8,
            "#657252",
            .8
        );

        g.smoothEllipse(
            x - 1.5, y - 3,
            1.8, .8,
            "#788064"
        );

        g.smoothEllipse(
            x + 1.5, y - 5,
            1.8, .8,
            "#899573"
        );

        for (let i = 0; i < 5; i++) {

            const angle = i * Math.PI * 2 / 5;

            const px = x + Math.cos(angle) * 1.7;
            const py = y - 9 + Math.sin(angle) * 1.7;

            g.smoothEllipse(
                px, py,
                1.25, 1.25,
                palette[0]
            );

            g.smoothEllipse(
                px - .3, py - .4,
                .9, .9,
                palette[1]
            );

        }

        g.smoothEllipse(
            x, y - 9,
            .9, .9,
            "#B49A68"
        );

    }

    function flowerPatch(g, x, y, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        const types = [
            "pink",
            "white",
            "rose",
            "yellow",
            "purple"
        ];

        const flowers = [];

        for (let i = 0; i < 9; i++) {

            flowers.push({

                x: x + rng() * 30,
                y: y + rng() * 18,

                type: types[
                    Math.floor(rng() * types.length)
                ]

            });

        }

        flowers.sort((a, b) => a.y - b.y);

        flowers.forEach(flower => {

            wildflower(
                g,
                flower.x,
                flower.y,
                flower.type
            );

        });

    }

    /* ======================================
       FLOR INDIVIDUAL DE CEREZO
    ====================================== */

    function blossom(g, x, y, size, color) {

        for (let i = 0; i < 5; i++) {

            const angle = i * Math.PI * 2 / 5;

            g.smoothEllipse(

                x + Math.cos(angle) * size,

                y + Math.sin(angle) * size,

                size * .85,

                size * .85,

                color

            );

        }

        g.finePixel(
            x, y,
            "#C18D9A"
        );

        g.finePixel(
            x - .5, y - .5,
            "#FFF4E5"
        );

    }

    /* ======================================
       CEREZOS HD
    ====================================== */

    function cherryTree(g, x, y, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        const scale = .78 + rng() * .28;

        const lean = rng() * 10 - 5;

        g.softShadow(
            x + 9, y + 2,
            27 * scale,
            9 * scale,
            "#48583E",
            .3
        );

        g.ctx.save();

        g.ctx.translate(x, y);

        g.ctx.scale(scale, scale);

        /* Raíces */

        g.curve(
            0, -8,
            -4, -1,
            -10, 2,
            "#49302B",
            3
        );

        g.curve(
            1, -8,
            5, -2,
            10, 1,
            "#69483C",
            3
        );

        /* Tronco irregular */

        g.polygon([

            [-5, 0],
            [-4, -15],
            [-3, -29],
            [lean - 3, -43],
            [lean + 3, -43],
            [4, -28],
            [3, -13],
            [5, 0]

        ], "#49302B");

        g.curve(
            -1, -1,
            -3, -22,
            lean, -42,
            "#88634F",
            4
        );

        g.curve(
            -2, -2,
            -3, -20,
            lean - 1, -40,
            "#B18B70",
            1.2
        );

        /* Ramas */

        g.curve(
            0, -23,
            -10, -31,
            -21, -43,
            "#69483C",
            4
        );

        g.curve(
            1, -29,
            13, -36,
            21, -49,
            "#49302B",
            3.5
        );

        g.curve(
            lean, -37,
            lean - 6, -48,
            lean - 3, -60,
            "#88634F",
            3
        );

        /* Copas de formas variables */

        const clusters = [

            [-19, -40, 13, 11],
            [17, -44, 14, 13],
            [-13, -53, 15, 13],
            [7, -59, 16, 13],
            [0, -43, 18, 14],
            [24, -34, 10, 9],
            [-23, -30, 10, 8]

        ].map(([cx, cy, rx, ry]) => ({

            x: cx + rng() * 6 - 3,

            y: cy + rng() * 7 - 3.5,

            rx: rx * (.85 + rng() * .3),

            ry: ry * (.85 + rng() * .3)

        }));

        /* Sombras de la copa */

        clusters.forEach(c => {

            g.smoothEllipse(
                c.x,
                c.y + 2,
                c.rx,
                c.ry,
                "#A96C80"
            );

        });

        /* Volumen intermedio */

        clusters.forEach(c => {

            g.smoothEllipse(
                c.x - 1,
                c.y - 1,
                c.rx - 1,
                c.ry - 1,
                "#C18D9A"
            );

        });

        /* Flores iluminadas */

        clusters.forEach(c => {

            g.smoothEllipse(
                c.x - 2,
                c.y - 4,
                c.rx * .8,
                c.ry * .75,
                "#DFB4BB"
            );

            g.smoothEllipse(
                c.x - 4,
                c.y - 6,
                c.rx * .55,
                c.ry * .45,
                "#E8C5CC"
            );

        });

        /* Pequeños grupos florales */

        clusters.forEach(c => {

            for (let i = 0; i < 17; i++) {

                const angle = rng() * Math.PI * 2;

                const distance = Math.sqrt(rng()) * .85;

                const px = c.x +
                    Math.cos(angle) * c.rx * distance;

                const py = c.y +
                    Math.sin(angle) * c.ry * distance;

                const palette = [

                    "#F1D5D8",
                    "#E8C5CC",
                    "#DFB4BB",
                    "#C18D9A"

                ];

                blossom(

                    g,

                    px, py,

                    .55 + rng() * .55,

                    palette[
                        Math.floor(rng() * palette.length)
                    ]

                );

            }

        });

        g.ctx.restore();

        /* Pétalos caídos */

        for (let i = 0; i < 12; i++) {

            g.smoothEllipse(

                x - 22 + rng() * 44,

                y - 2 + rng() * 9,

                .9, .45,

                rng() > .5
                    ? "#DFB4BB"
                    : "#C18D9A"

            );

        }

    }

    /* ======================================
       ÁRBOLES VERDES HD
    ====================================== */

    function oakTree(g, x, y, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        const scale = .8 + rng() * .3;

        g.softShadow(
            x + 7, y + 2,
            24 * scale,
            9 * scale,
            "#48583E",
            .3
        );

        g.ctx.save();

        g.ctx.translate(x, y);

        g.ctx.scale(scale, scale);

        /* Tronco */

        g.polygon([

            [-5, 0],
            [-3, -18],
            [-4, -40],
            [4, -40],
            [3, -18],
            [5, 0]

        ], "#49302B");

        g.curve(
            0, 0,
            -2, -19,
            0, -39,
            "#88634F",
            4
        );

        g.curve(
            -2, -2,
            -3, -19,
            -2, -37,
            "#B18B70",
            1
        );

        /* Ramas */

        g.curve(
            0, -20,
            -9, -30,
            -18, -43,
            "#69483C",
            4
        );

        g.curve(
            0, -25,
            10, -35,
            18, -43,
            "#69483C",
            3
        );

        const clusters = [

            [-16, -35, 14, 13],
            [15, -39, 14, 14],
            [0, -51, 18, 16],
            [0, -32, 20, 14],
            [-12, -48, 12, 11]

        ].map(([cx, cy, rx, ry]) => ({

            x: cx + rng() * 5 - 2.5,
            y: cy + rng() * 5 - 2.5,
            rx,
            ry

        }));

        clusters.forEach(c => {

            g.smoothEllipse(
                c.x, c.y + 2,
                c.rx, c.ry,
                "#48583E"
            );

        });

        clusters.forEach(c => {

            g.smoothEllipse(
                c.x - 1, c.y - 1,
                c.rx - 1, c.ry - 1,
                "#657252"
            );

            g.smoothEllipse(
                c.x - 3, c.y - 4,
                c.rx * .8, c.ry * .75,
                "#899573"
            );

        });

        /* Hojas pequeñas agrupadas */

        clusters.forEach(c => {

            for (let i = 0; i < 23; i++) {

                const angle = rng() * Math.PI * 2;

                const distance = Math.sqrt(rng()) * .8;

                const px = c.x +
                    Math.cos(angle) * c.rx * distance;

                const py = c.y +
                    Math.sin(angle) * c.ry * distance;

                g.smoothEllipse(

                    px, py,

                    1 + rng(),

                    .65,

                    rng() > .5
                        ? "#A3AE82"
                        : "#788064"

                );

            }

        });

        g.ctx.restore();

    }

    /* ======================================
       ROSALES DETALLADOS
    ====================================== */

    function roseBush(g, x, y, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        g.softShadow(
            x + 3, y + 2,
            17, 6,
            "#48583E",
            .25
        );

        g.smoothEllipse(
            x, y - 4,
            15, 8,
            "#48583E"
        );

        g.smoothEllipse(
            x - 7, y - 8,
            8, 8,
            "#657252"
        );

        g.smoothEllipse(
            x + 6, y - 9,
            9, 9,
            "#788064"
        );

        g.smoothEllipse(
            x, y - 13,
            8, 7,
            "#899573"
        );

        for (let i = 0; i < 24; i++) {

            g.smoothEllipse(

                x - 12 + rng() * 24,

                y - 17 + rng() * 14,

                1.6, .8,

                rng() > .5
                    ? "#899573"
                    : "#556649"

            );

        }

        for (let i = 0; i < 8; i++) {

            const fx = x - 10 + rng() * 20;
            const fy = y - 16 + rng() * 12;

            g.smoothEllipse(
                fx, fy,
                3, 2.8,
                "#98586E"
            );

            g.smoothEllipse(
                fx - .4, fy - .5,
                2.5, 2.2,
                "#C18D9A"
            );

            g.curve(
                fx - 1.7, fy,
                fx, fy - 3,
                fx + 1.7, fy,
                "#F1D5D8",
                .8
            );

            g.curve(
                fx + 1, fy,
                fx, fy + 1.7,
                fx - 1, fy,
                "#B77C8D",
                .7
            );

        }

    }

    /* ======================================
       CAMINOS DE PIEDRA IRREGULAR
    ====================================== */

    function stonePath(g, x, y, width, height, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        g.roundedRect(
            x - 1, y - 1,
            width + 2,
            height + 2,
            3,
            "#8F9474"
        );

        g.roundedRect(
            x, y,
            width, height,
            3,
            "#A99A80"
        );

        g.ctx.save();

        g.ctx.beginPath();

        g.ctx.rect(x, y, width, height);

        g.ctx.clip();

        for (let row = 0; row < height; row += 8) {

            let col = row % 16 === 0 ? 0 : -5;

            while (col < width) {

                const w = 8 + Math.floor(rng() * 7);

                const h = 6 + rng();

                const px = x + col;
                const py = y + row;

                const palette = [

                    "#C7B9A1",
                    "#D3C6AF",
                    "#BEB099",
                    "#D9CBB5",
                    "#C4B39B"

                ];

                const color = palette[
                    Math.floor(rng() * palette.length)
                ];

                g.polygon([

                    [px + 1, py + 1],
                    [px + w - 2, py],
                    [px + w - 1, py + 2],
                    [px + w - 2, py + h - 1],
                    [px + 2, py + h],
                    [px, py + 3]

                ], "#998B75");

                g.polygon([

                    [px + 1, py + 1],
                    [px + w - 3, py + .5],
                    [px + w - 2, py + 2],
                    [px + w - 3, py + h - 2],
                    [px + 2, py + h - 1],
                    [px + 1, py + 3]

                ], color);

                g.fineRect(
                    px + 2,
                    py + 1,
                    Math.max(1, w - 5),
                    .5,
                    "#E4D7C0"
                );

                col += w + 1;

            }

        }

        g.ctx.restore();

    }

    /* ======================================
       CERCA DE MADERA ENVEJECIDA
    ====================================== */

    function fence(g, x, y, length) {

        const rng = PixelEngine.seededRandom(
            Math.round(x + y)
        );

        g.softShadow(
            x + length / 2,
            y + 2,
            length / 2,
            5,
            "#49302B",
            .15
        );

        g.rect(
            x, y - 13,
            length, 3,
            "#88634F"
        );

        g.rect(
            x, y - 5,
            length, 3,
            "#88634F"
        );

        for (let i = 0; i < length; i += 9) {

            const variation = Math.round(rng() * 2);

            g.polygon([

                [x + i, y - 17],
                [x + i + 3, y - 21 - variation],
                [x + i + 6, y - 17],
                [x + i + 6, y + 2],
                [x + i, y + 2]

            ], "#69483C");

            g.polygon([

                [x + i + 1, y - 17],
                [x + i + 3, y - 20 - variation],
                [x + i + 5, y - 17],
                [x + i + 5, y + 1],
                [x + i + 1, y + 1]

            ], "#D3B99B");

            g.fineRect(
                x + i + 1.5,
                y - 16,
                .5, 16,
                "#F1E3CE"
            );

            g.fineRect(
                x + i + 4,
                y - 12,
                .5, 9,
                "#B18B70"
            );

            g.finePixel(
                x + i + 3,
                y - 10,
                "#88634F"
            );

        }

    }

    /* ======================================
       BANCO VINTAGE
    ====================================== */

    function bench(g, x, y) {

        g.softShadow(
            x + 15, y + 3,
            20, 5,
            "#49302B",
            .25
        );

        /* Patas de hierro */

        g.curve(
            x + 4, y - 9,
            x + 1, y - 2,
            x + 3, y + 4,
            "#49302B",
            2.5
        );

        g.curve(
            x + 26, y - 9,
            x + 29, y - 2,
            x + 27, y + 4,
            "#49302B",
            2.5
        );

        /* Respaldo */

        g.roundedRect(
            x, y - 19,
            31, 12,
            2,
            "#49302B"
        );

        for (let i = 0; i < 3; i++) {

            g.rect(
                x + 2,
                y - 18 + i * 3,
                27, 2,
                "#B18B70"
            );

            g.fineRect(
                x + 3,
                y - 18 + i * 3,
                25, .5,
                "#D3B99B"
            );

        }

        /* Asiento */

        g.polygon([

            [x, y - 8],
            [x + 30, y - 8],
            [x + 34, y - 3],
            [x - 4, y - 3]

        ], "#49302B");

        g.polygon([

            [x + 1, y - 7],
            [x + 29, y - 7],
            [x + 32, y - 4],
            [x - 2, y - 4]

        ], "#B18B70");

        /* Brazos ornamentados */

        g.curve(
            x + 1, y - 13,
            x - 6, y - 14,
            x - 2, y - 5,
            "#49302B",
            1.5
        );

        g.curve(
            x + 29, y - 13,
            x + 36, y - 14,
            x + 32, y - 5,
            "#49302B",
            1.5
        );

    }

    /* ======================================
       FAROL EUROPEO
    ====================================== */

    function lamp(g, x, y, lit = true) {

        const metal = "#30252A";

        g.softShadow(
            x + 3, y,
            8, 4,
            "#49302B",
            .25
        );

        g.roundedRect(
            x - 3, y - 5,
            7, 6,
            1,
            metal
        );

        g.rect(
            x - 1, y - 32,
            3, 28,
            metal
        );

        g.fineRect(
            x, y - 30,
            .5, 24,
            "#77656B"
        );

        g.smoothEllipse(
            x, y - 32,
            3, 2,
            metal
        );

        /* Cristales */

        g.polygon([

            [x - 7, y - 47],
            [x + 7, y - 47],
            [x + 4, y - 34],
            [x - 4, y - 34]

        ], metal);

        g.polygon([

            [x - 5, y - 45],
            [x + 5, y - 45],
            [x + 2.5, y - 36],
            [x - 2.5, y - 36]

        ], lit ? "#E4CEA0" : "#A99A80");

        g.fineRect(
            x - .5, y - 45,
            1, 10,
            metal
        );

        /* Techo ornamentado */

        g.polygon([

            [x - 9, y - 47],
            [x - 4, y - 50],
            [x, y - 56],
            [x + 4, y - 50],
            [x + 9, y - 47]

        ], metal);

        g.finePixel(
            x, y - 55,
            "#B49A68"
        );

        if (lit) {

            g.glow(
                x, y - 40,
                12,
                "#F5D99C",
                .12
            );

            g.fineRect(
                x - 3, y - 43,
                1, 5,
                "#FFF4D5"
            );

        }

    }

    /* ======================================
       NENÚFARES
    ====================================== */

    function lilyPad(g, x, y, flower = true) {

        g.smoothEllipse(
            x, y,
            7, 4,
            "#48583E"
        );

        g.smoothEllipse(
            x - .5, y - 1,
            6, 3,
            "#899573"
        );

        g.curve(
            x - 4, y,
            x, y - 1,
            x + 4, y - 2,
            "#A5AE87",
            .5
        );

        g.polygon([

            [x, y],
            [x + 7, y - 3],
            [x + 7, y + 1]

        ], "#8FB0AC");

        if (flower) {

            for (let i = 0; i < 6; i++) {

                const angle = i * Math.PI * 2 / 6;

                g.smoothEllipse(

                    x + Math.cos(angle) * 2,

                    y - 4 + Math.sin(angle) * 1.5,

                    1.8, 2.4,

                    i % 2 === 0
                        ? "#DFB4BB"
                        : "#F1D5D8"

                );

            }

            g.smoothEllipse(
                x, y - 4,
                1, 1,
                "#E4CEA0"
            );

        }

    }

    /* ======================================
       ESTANQUE ROMÁNTICO
    ====================================== */

    function pond(g, x, y, rx, ry, time = 0) {

        g.softShadow(
            x + 4, y + 3,
            rx + 7, ry + 6,
            "#48583E",
            .22
        );

        /* Orilla */

        g.smoothEllipse(
            x, y,
            rx + 4, ry + 4,
            "#788064"
        );

        g.smoothEllipse(
            x, y,
            rx + 2, ry + 2,
            "#B5A88F"
        );

        /* Agua */

        g.smoothEllipse(
            x, y,
            rx, ry,
            "#63898D"
        );

        g.smoothEllipse(
            x - 1, y - 2,
            rx - 3, ry - 3,
            "#8FB0AC"
        );

        g.smoothEllipse(
            x - 5, y - 4,
            rx - 8, ry - 7,
            "#A8C3BA"
        );

        /* Reflejos suaves */

        for (let i = 0; i < 10; i++) {

            const px = x +

                Math.sin(i * 2.7 + time * .3)
                * rx * .7;

            const py = y +

                Math.cos(i * 3.1)
                * ry * .6;

            g.fineRect(
                px - 3,
                py,
                5 + i % 4,
                .5,
                "#D0DDD0"
            );

        }

        /* Piedras alrededor del estanque */

        const rng = PixelEngine.seededRandom(54);

        for (let i = 0; i < 22; i++) {

            const angle = i * Math.PI * 2 / 22;

            const px = x + Math.cos(angle) * (rx + 2);

            const py = y + Math.sin(angle) * (ry + 2);

            const size = 1.5 + rng() * 1.5;

            g.smoothEllipse(
                px, py,
                size, size * .65,
                "#A99A80"
            );

            g.smoothEllipse(
                px - .5, py - .5,
                size * .75, size * .45,
                "#D3C6AF"
            );

        }

        lilyPad(g, x - 13, y + 3, true);

        lilyPad(g, x + 17, y - 5, false);

        lilyPad(g, x + 8, y + 9, true);

        grassTuft(g, x - rx, y + 3);

        grassTuft(g, x + rx - 2, y + 5);

        grassTuft(g, x + 12, y + ry);

    }

    /* ======================================
       NUEVO: PUENTE DE MADERA
    ====================================== */

    function bridge(g, x, y, width = 48) {

        g.softShadow(
            x, y + 5,
            width / 2 + 3, 9,
            "#49302B",
            .25
        );

        /* Tablas del puente */

        for (let i = 0; i < width; i += 4) {

            const t = i / width;

            const px = x - width / 2 + i;

            const py = y -
                Math.sin(t * Math.PI) * 7;

            g.rect(
                px, py,
                4, 13,
                "#88634F"
            );

            g.rect(
                px, py,
                3, 12,
                "#B18B70"
            );

            g.fineRect(
                px + .5, py + 1,
                .5, 10,
                "#D3B99B"
            );

        }

        /* Postes */

        for (let i = 0; i <= 4; i++) {

            const t = i / 4;

            const px = x - width / 2 + t * width;

            const py = y -
                Math.sin(t * Math.PI) * 7;

            g.rect(
                px - 1, py - 10,
                3, 13,
                "#69483C"
            );

            g.rect(
                px - 1, py + 2,
                3, 13,
                "#69483C"
            );

        }

        /* Barandas curvas */

        g.curve(

            x - width / 2, y - 9,

            x, y - 23,

            x + width / 2, y - 9,

            "#49302B",

            2.5

        );

        g.curve(

            x - width / 2, y + 3,

            x, y - 11,

            x + width / 2, y + 3,

            "#69483C",

            2.5

        );

        g.curve(

            x - width / 2, y - 10,

            x, y - 24,

            x + width / 2, y - 10,

            "#B18B70",

            .8

        );

    }

    /* ======================================
       NUEVO: HONGUITOS
    ====================================== */

    function mushroom(g, x, y, size = 1) {

        g.softShadow(
            x, y,
            4 * size,
            2 * size,
            "#49302B",
            .2
        );

        g.smoothEllipse(
            x, y - 3 * size,
            1.5 * size,
            3 * size,
            "#F1E3CE"
        );

        g.smoothEllipse(
            x, y - 6 * size,
            4 * size,
            2.7 * size,
            "#98586E"
        );

        g.smoothEllipse(
            x - size, y - 7 * size,
            2 * size,
            1.2 * size,
            "#C18D9A"
        );

        g.finePixel(
            x - size,
            y - 6 * size,
            "#FFF4E5"
        );

        g.finePixel(
            x + size,
            y - 7 * size,
            "#FFF4E5"
        );

    }

    /* ======================================
       NUEVO: FRESAS SILVESTRES
    ====================================== */

    function strawberryPatch(g, x, y, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        for (let i = 0; i < 7; i++) {

            const px = x + rng() * 15 - 7;

            const py = y + rng() * 8 - 4;

            g.smoothEllipse(
                px - 2, py - 3,
                3, 1.5,
                "#657252"
            );

            g.smoothEllipse(
                px + 2, py - 3,
                3, 1.5,
                "#899573"
            );

            g.heart(
                px, py,
                1,
                "#98586E"
            );

            g.finePixel(
                px - 1,
                py - 1,
                "#E4CEA0"
            );

            g.finePixel(
                px + 1,
                py + 1,
                "#E4CEA0"
            );

        }

    }

    /* ======================================
       MARIPOSAS HD
    ====================================== */

    function butterfly(g, x, y, time, type = "rose") {

        const palettes = {

            rose: [
                "#C18D9A",
                "#F1D5D8",
                "#98586E"
            ],

            cream: [
                "#E4CEA0",
                "#FFF4E5",
                "#B49A68"
            ],

            purple: [
                "#A897B4",
                "#D9C9E1",
                "#786782"
            ]

        };

        const palette = palettes[type] || palettes.rose;

        const flap = .8 +

            Math.abs(Math.sin(time * 9)) * 3;

        const fy = y + Math.sin(time * 2) * 2;

        [-1, 1].forEach(direction => {

            const px = x + direction * flap;

            g.smoothEllipse(
                px, fy - 2,
                flap, 3.5,
                palette[2]
            );

            g.smoothEllipse(
                px, fy - 2.5,
                flap * .8, 2.8,
                palette[0]
            );

            g.smoothEllipse(
                px, fy + 1,
                flap * .7, 2,
                palette[2]
            );

            g.smoothEllipse(
                px, fy + .5,
                flap * .5, 1.4,
                palette[0]
            );

            g.finePixel(
                px, fy - 3,
                palette[1]
            );

        });

        g.smoothEllipse(
            x, fy,
            .6, 3,
            "#49302B"
        );

        g.curve(
            x, fy - 2,
            x - 1, fy - 4,
            x - 2, fy - 5,
            "#49302B",
            .5
        );

        g.curve(
            x, fy - 2,
            x + 1, fy - 4,
            x + 2, fy - 5,
            "#49302B",
            .5
        );

    }

    /* ======================================
       PÉTALOS FLOTANTES
    ====================================== */

    function fallingPetals(g, width, height, time) {

        const rng = PixelEngine.seededRandom(720);

        for (let i = 0; i < 16; i++) {

            const startX = rng() * width;
            const startY = rng() * height;

            const speed = 3 + rng() * 5;

            const x = (

                startX +

                time * speed +

                Math.sin(time * .7 + i) * 9

            ) % width;

            const y = (

                startY +

                time * speed * .6

            ) % height;

            g.ctx.save();

            g.ctx.translate(x, y);

            g.ctx.rotate(time * .6 + i);

            g.smoothEllipse(
                0, 0,
                1.3, .65,
                i % 2 === 0
                    ? "#DFB4BB"
                    : "#F1D5D8"
            );

            g.ctx.restore();

        }

    }

    /* ======================================
       NUEVO: LUCIÉRNAGAS
    ====================================== */

    function fireflies(g, width, height, time) {

        const rng = PixelEngine.seededRandom(532);

        for (let i = 0; i < 22; i++) {

            const x = rng() * width +

                Math.sin(time * .5 + i) * 8;

            const y = rng() * height +

                Math.cos(time * .6 + i) * 5;

            const opacity =

                .2 + Math.abs(
                    Math.sin(time * 1.5 + i)
                ) * .65;

            g.glow(
                x, y,
                5,
                "#F5D99C",
                opacity * .5
            );

            g.ctx.save();

            g.ctx.globalAlpha = opacity;

            g.fineRect(
                x, y,
                1, 1,
                "#FFF4D5"
            );

            g.ctx.restore();

        }

    }

    /* ======================================
       FUNCIONES PÚBLICAS
    ====================================== */

    return {

        colors,

        grass,
        grassTuft,

        wildflower,
        flowerPatch,
        blossom,

        cherryTree,
        oakTree,
        roseBush,

        stonePath,
        fence,
        bench,
        lamp,

        pond,
        lilyPad,
        bridge,

        mushroom,
        strawberryPatch,

        butterfly,
        fallingPetals,
        fireflies

    };

})();