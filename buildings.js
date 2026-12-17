/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   EL ROSAL VILLAGE — VINTAGE BUILDINGS
========================================== */

const VillageBuildings = (() => {

    const colors = {

        burgundy: "#591D35",
        burgundyDark: "#361421",
        burgundyLight: "#98576A",

        rose: "#C18D9A",
        roseLight: "#DFB4BB",

        cream: "#F1E3CE",
        ivory: "#FFF4E5",
        beige: "#D9C5AB",

        wood: "#88634F",
        woodLight: "#B18B70",
        woodDark: "#49302B",

        gold: "#B49A68",
        goldLight: "#E4CEA0",

        olive: "#788064",
        greenDark: "#48583E",

        glass: "#897B91",
        glassLight: "#B7A8BD",

        warmLight: "#F5D99C"

    };

    /* ======================================
       TEXTO PIXELADO
    ====================================== */

    function text(g, value, x, y, size, color) {

        g.ctx.save();

        g.ctx.font = `bold ${size}px Georgia`;

        g.ctx.textAlign = "center";

        g.ctx.textBaseline = "middle";

        g.ctx.fillStyle = color;

        g.ctx.fillText(value, x, y);

        g.ctx.restore();

    }

    /* ======================================
       PAREDES DE LADRILLO
    ====================================== */

    function brickWall(g, x, y, w, h, base) {

        g.rect(x, y, w, h, base);

        const mortar = PixelEngine.mix(
            base,
            colors.woodDark,
            .18
        );

        const light = PixelEngine.mix(
            base,
            colors.ivory,
            .3
        );

        for (let row = 0; row < h; row += 6) {

            g.rect(
                x,
                y + row,
                w,
                1,
                mortar
            );

            const offset = row % 12 === 0 ? 0 : 6;

            for (
                let col = offset;
                col < w;
                col += 12
            ) {

                g.rect(

                    x + col,

                    y + row,

                    1,

                    Math.min(6, h - row),

                    mortar

                );

                if (col + 3 < w && row + 2 < h) {

                    g.rect(

                        x + col + 2,

                        y + row + 2,

                        Math.min(7, w - col - 2),

                        1,

                        light

                    );

                }

            }

        }

    }

    /* ======================================
       TEJADO TRIANGULAR
    ====================================== */

    function cottageRoof(g, x, y, w, h, color) {

        const dark = PixelEngine.mix(
            color,
            colors.woodDark,
            .45
        );

        const light = PixelEngine.mix(
            color,
            colors.ivory,
            .22
        );

        g.polygon([

            [x - 6, y + h],

            [x + w / 2, y],

            [x + w + 6, y + h]

        ], dark);

        g.polygon([

            [x, y + h - 4],

            [x + w / 2, y + 5],

            [x + w, y + h - 4]

        ], color);

        /* TEJAS INDIVIDUALES */

        for (let row = 9; row < h - 3; row += 5) {

            const halfWidth =

                (w / 2) * (row / h);

            const left = Math.ceil(
                x + w / 2 - halfWidth + 3
            );

            const right = Math.floor(
                x + w / 2 + halfWidth - 3
            );

            if (right <= left) continue;

            g.rect(

                left,

                y + row,

                right - left,

                1,

                dark

            );

            for (

                let col = left + row % 3;

                col < right;

                col += 9

            ) {

                g.rect(

                    col,

                    y + row - 3,

                    1,

                    3,

                    dark

                );

                g.rect(

                    col + 1,

                    y + row - 3,

                    Math.min(5, right - col),

                    1,

                    light

                );

            }

        }

        /* REMATE DEL TEJADO */
        g.rect(Math.round(x + w / 2) - 2, y + 2, 4, 2, light);
        /* BORDE INFERIOR */

        g.rect(

            x - 7,

            y + h - 2,

            w + 14,

            5,

            dark

        );

        g.rect(

            x - 6,

            y + h - 2,

            w + 12,

            1,

            light

        );

    }

    /* ======================================
       TEJADO DE COMERCIO
    ====================================== */

    function shopRoof(g, x, y, w, h, color) {

        const dark = PixelEngine.mix(
            color,
            colors.woodDark,
            .4
        );

        const light = PixelEngine.mix(
            color,
            colors.ivory,
            .2
        );

        g.polygon([

            [x - 7, y + h],

            [x + 9, y],

            [x + w - 9, y],

            [x + w + 7, y + h]

        ], dark);

        g.polygon([

            [x - 3, y + h - 3],

            [x + 12, y + 3],

            [x + w - 12, y + 3],

            [x + w + 3, y + h - 3]

        ], color);

        for (let row = 5; row < h; row += 5) {

            const inset = Math.round(
                12 * (1 - row / h)
            );

            g.rect(

                x + inset,

                y + row,

                w - inset * 2,

                1,

                dark

            );

            for (

                let col = inset + row % 4;

                col < w - inset - 3;

                col += 9

            ) {

                g.rect(
                    x + col,
                    y + row - 3,
                    1, 3,
                    dark
                );

                g.rect(
                    x + col + 1,
                    y + row - 3,
                    3, 1,
                    light
                );

            }

        }

        g.rect(
            x - 8,
            y + h - 2,
            w + 16,
            5,
            dark
        );

    }

    /* ======================================
       CHIMENEA
    ====================================== */

    function chimney(g, x, y) {

        brickWall(

            g,

            x,

            y,

            12,

            24,

            "#9C6D59"

        );

        g.rect(

            x - 2,

            y - 3,

            16,

            5,

            colors.woodDark

        );

        g.rect(

            x - 1,

            y - 3,

            14,

            1,

            "#C39B7D"

        );

    }

    /* ======================================
       HUMO ANIMADO
    ====================================== */

    function smoke(g, x, y, time) {

        g.ctx.save();

        for (let i = 0; i < 5; i++) {

            const phase =

                (time * 7 + i * 8) % 38;

            const px = x + Math.round(

                Math.sin(time + i) * 4 +

                phase * .35

            );

            const py = y - phase;

            g.ctx.globalAlpha =

                .55 * (1 - phase / 38);

            g.ellipse(

                px,

                py,

                3 + Math.floor(phase / 8),

                2 + Math.floor(phase / 12),

                "#F1E3CE"

            );

        }

        g.ctx.restore();

    }

    /* ======================================
       VENTANA VINTAGE
    ====================================== */

    function window(g, x, y, w, h, options = {}) {

        const frame =

            options.frame || colors.woodDark;

        const glass = options.lit

            ? colors.warmLight

            : colors.glass;

        /* MARCO EXTERIOR */

        g.roundedRect(

            x - 2, y - 2,

            w + 4, h + 4,

            3,

            frame

        );

        g.roundedRect(

            x, y,

            w, h,

            2,

            colors.beige

        );

        /* CRISTAL */

        g.rect(

            x + 2,

            y + 2,

            w - 4,

            h - 4,

            glass

        );

        /* REFLEJOS */

        g.line(

            x + 4,

            y + h - 5,

            x + w - 5,

            y + 4,

            options.lit

                ? "#FFF1CB"

                : colors.glassLight

        );

        /* DIVISIONES */

        g.rect(

            x + Math.floor(w / 2) - 1,

            y + 1,

            2,

            h - 2,

            frame

        );

        g.rect(

            x + 1,

            y + Math.floor(h / 2),

            w - 2,

            2,

            frame

        );

        /* CORTINAS */

        if (options.curtains) {

            g.polygon([

                [x + 2, y + 2],

                [x + 8, y + 2],

                [x + 4, y + h - 3],

                [x + 2, y + h - 3]

            ], colors.roseLight);

            g.polygon([

                [x + w - 2, y + 2],

                [x + w - 8, y + 2],

                [x + w - 4, y + h - 3],

                [x + w - 2, y + h - 3]

            ], colors.roseLight);

        }

        /* ALFÉIZAR */

        g.rect(

            x - 4,

            y + h + 1,

            w + 8,

            4,

            frame

        );

        g.rect(

            x - 3,

            y + h + 1,

            w + 6,

            1,

            colors.beige

        );

    }

    /* ======================================
       JARDINERA CON FLORES
    ====================================== */

    function flowerBox(g, x, y, w) {

        g.rect(

            x - 1,

            y,

            w + 2,

            7,

            colors.woodDark

        );

        g.rect(

            x,

            y + 1,

            w,

            5,

            colors.wood

        );

        g.rect(

            x,

            y + 1,

            w,

            1,

            colors.woodLight

        );

        for (let i = 2; i < w; i += 5) {

            const height = 3 + i % 4;

            g.line(

                x + i,

                y,

                x + i,

                y - height,

                colors.greenDark

            );

            g.pixel(

                x + i - 1,

                y - 2,

                colors.olive

            );

            g.circle(

                x + i,

                y - height,

                2,

                i % 3 === 0

                    ? colors.ivory

                    : colors.roseLight

            );

            g.pixel(

                x + i,

                y - height,

                colors.gold

            );

        }

    }

    /* ======================================
       PUERTA DE MADERA
    ====================================== */

    function door(g, x, y, w, h, color) {

        g.roundedRect(

            x - 2,

            y - 2,

            w + 4,

            h + 2,

            5,

            colors.woodDark

        );

        g.roundedRect(

            x,

            y,

            w,

            h,

            4,

            color

        );

        const dark = PixelEngine.mix(

            color,

            colors.woodDark,

            .3

        );

        const light = PixelEngine.mix(

            color,

            colors.ivory,

            .2

        );

        /* TABLAS */

        for (let i = 4; i < w; i += 5) {

            g.rect(

                x + i,

                y + 3,

                1,

                h - 5,

                dark

            );

        }

        /* CRISTAL SUPERIOR */

        g.roundedRect(

            x + 4,

            y + 5,

            w - 8,

            12,

            3,

            colors.woodDark

        );

        g.roundedRect(

            x + 5,

            y + 6,

            w - 10,

            10,

            2,

            colors.warmLight

        );

        g.rect(

            x + Math.floor(w / 2),

            y + 6,

            1,

            10,

            colors.woodDark

        );

        /* PANEL INFERIOR */

        g.rect(

            x + 4,

            y + 21,

            w - 8,

            Math.max(3, h - 26),

            dark

        );

        g.rect(

            x + 5,

            y + 22,

            w - 10,

            Math.max(1, h - 28),

            light

        );

        /* MOLDURA DEL PANEL */
        if (h > 30) {
            g.rect(x + 5, y + 22, w - 10, 1, colors.gold);
            g.rect(x + 5, y + h - 6, w - 10, 1, dark);
        }
        /* PICAPORTE DORADO */

        g.circle(

            x + w - 5,

            y + Math.floor(h / 2),

            2,

            colors.gold

        );

        g.pixel(

            x + w - 6,

            y + Math.floor(h / 2) - 1,

            colors.goldLight

        );

        /* ESCALÓN */

        g.rect(

            x - 4,

            y + h,

            w + 8,

            4,

            "#A99A80"

        );

        g.rect(

            x - 6,

            y + h + 4,

            w + 12,

            3,

            "#C7B9A1"

        );

    }

    /* ======================================
       MACETA DE TERRACOTA
    ====================================== */

    function flowerPot(g, x, y, type = "rose") {

        const flowerColor = type === "white"

            ? colors.ivory

            : colors.roseLight;

        g.ellipse(

            x,

            y + 1,

            8, 3,

            "#788064"

        );

        g.polygon([

            [x - 7, y - 10],

            [x + 7, y - 10],

            [x + 5, y],

            [x - 5, y]

        ], "#9C6D59");

        g.rect(

            x - 8,

            y - 12,

            16, 4,

            "#B8866C"

        );

        g.rect(

            x - 7,

            y - 12,

            14, 1,

            "#D5AB8E"

        );

        for (let i = -2; i <= 2; i++) {

            const px = x + i * 3;

            const py = y - 22 + Math.abs(i) * 2;

            g.line(

                x,

                y - 11,

                px,

                py,

                colors.greenDark

            );

            g.ellipse(

                px + 2,

                py + 4,

                3, 1,

                colors.olive

            );

            g.circle(

                px,

                py,

                3,

                colors.rose

            );

            g.circle(

                px,

                py - 1,

                2,

                flowerColor

            );

            g.pixel(

                px,

                py,

                colors.gold

            );

        }

    }

    /* ======================================
       ENREDADERAS
    ====================================== */

    function climbingRoses(g, x, y, h, seed = 1) {

        const rng = PixelEngine.seededRandom(seed);

        let previousX = x;

        let previousY = y;

        for (let i = 0; i < h; i += 4) {

            const px = x + Math.round(

                Math.sin(i * .2) * 5

            );

            const py = y - i;

            g.line(

                previousX,

                previousY,

                px,

                py,

                colors.greenDark,

                2

            );

            g.ellipse(

                px - 3,

                py,

                3, 2,

                colors.olive

            );

            g.ellipse(

                px + 3,

                py - 2,

                3, 2,

                "#899573"

            );

            if (rng() > .45) {

                g.circle(

                    px,

                    py - 1,

                    3,

                    "#98586E"

                );

                g.circle(

                    px,

                    py - 2,

                    2,

                    colors.roseLight

                );

                g.pixel(

                    px - 1,

                    py - 3,

                    colors.ivory

                );

            }

            previousX = px;

            previousY = py;

        }

    }

    /* ======================================
       LETRERO ANTIGUO
    ====================================== */

    function sign(g, x, y, w, label) {

        g.roundedRect(

            x - 2,

            y - 2,

            w + 4,

            16,

            2,

            colors.woodDark

        );

        g.rect(

            x,

            y,

            w,

            12,

            colors.gold

        );

        g.rect(

            x + 1,

            y + 1,

            w - 2,

            10,

            colors.burgundy

        );

        g.pixel(

            x + 3,

            y + 5,

            colors.goldLight

        );

        g.pixel(

            x + w - 4,

            y + 5,

            colors.goldLight

        );

        text(

            g,

            label,

            x + w / 2,

            y + 6,

            7,

            colors.ivory

        );

    }

    /* ======================================
       TOLDO DE RAYAS
    ====================================== */

    function awning(g, x, y, w, color) {

        g.polygon([

            [x + 3, y],

            [x + w - 3, y],

            [x + w + 3, y + 13],

            [x - 3, y + 13]

        ], colors.woodDark);

        for (let i = 0; i < w; i += 8) {

            const stripe =

                Math.floor(i / 8) % 2 === 0

                    ? color

                    : colors.ivory;

            const width = Math.min(8, w - i);

            g.polygon([

                [x + i, y + 1],

                [x + i + width, y + 1],

                [x + i + width, y + 12],

                [x + i, y + 12]

            ], stripe);

            g.roundedRect(

                x + i,

                y + 11,

                width,

                6,

                2,

                stripe

            );

        }

        g.rect(

            x,

            y,

            w,

            1,

            colors.woodDark

        );

    }

    /* ======================================
       PASTELITOS PIXEL ART
    ====================================== */

    function cupcake(g, x, y, color) {

        g.polygon([

            [x - 4, y - 4],

            [x + 4, y - 4],

            [x + 3, y + 2],

            [x - 3, y + 2]

        ], "#9C6D59");

        g.rect(

            x - 2,

            y - 3,

            1, 4,

            "#D3B99B"

        );

        g.ellipse(

            x,

            y - 5,

            5, 3,

            color

        );

        g.ellipse(

            x,

            y - 8,

            3, 2,

            color

        );

        g.pixel(

            x - 1,

            y - 9,

            colors.ivory

        );

        g.circle(

            x,

            y - 10,

            1,

            colors.burgundy

        );

    }

    function cake(g, x, y, color) {

        g.ellipse(

            x,

            y + 2,

            8, 2,

            colors.gold

        );

        g.rect(

            x - 6,

            y - 6,

            12, 8,

            "#B18B70"

        );

        g.rect(

            x - 6,

            y - 3,

            12, 2,

            colors.ivory

        );

        g.ellipse(

            x,

            y - 6,

            6, 3,

            color

        );

        for (let i = -4; i <= 4; i += 4) {

            g.circle(

                x + i,

                y - 8,

                1,

                colors.burgundy

            );

        }

    }

    /* ======================================
       ESCAPARATE DE PASTELERÍA
    ====================================== */

    function bakeryWindow(g, x, y, w, h) {

        g.rect(

            x - 2,

            y - 2,

            w + 4,

            h + 4,

            colors.woodDark

        );

        g.rect(

            x,

            y,

            w,

            h,

            colors.warmLight

        );

        g.rect(

            x + 2,

            y + 2,

            w - 4,

            h - 4,

            "#E8C9A1"

        );

        /* ESTANTES */

        g.rect(

            x + 2,

            y + Math.floor(h / 2),

            w - 4,

            2,

            colors.wood

        );

        g.rect(

            x + 2,

            y + h - 4,

            w - 4,

            2,

            colors.wood

        );

        /* PASTELITOS */

        cupcake(

            g,

            x + 9,

            y + Math.floor(h / 2) - 2,

            colors.roseLight

        );

        cupcake(

            g,

            x + w - 9,

            y + Math.floor(h / 2) - 2,

            colors.ivory

        );

        cake(

            g,

            x + Math.floor(w / 2),

            y + h - 7,

            colors.rose

        );

        /* MACARONS EN EL ESTANTE INFERIOR */
        for (const [dx, tint] of [[5, colors.rose], [w - 5, colors.olive]]) {
            g.ellipse(x + dx, y + h - 8, 3, 2, tint);
            g.rect(x + dx - 2, y + h - 8, 5, 1, colors.ivory);
        }

        /* REFLEJOS */

        g.ctx.save();

        g.ctx.globalAlpha = .22;

        g.line(

            x + 4,

            y + h - 6,

            x + w - 4,

            y + 4,

            "#FFFFFF",

            2

        );

        g.ctx.restore();

        /* MARCO */

        g.rect(

            x - 3,

            y + h,

            w + 6,

            4,

            colors.woodDark

        );

    }

    /* ======================================
       EL ROSAL COTTAGE
    ====================================== */

    function cottage(g, x, y, time = 0) {

        const w = 104;

        const h = 72;

        /* SOMBRA */

        g.ellipse(

            x + w / 2,

            y + 4,

            61, 10,

            "#788064"

        );

        /* PAREDES */

        brickWall(

            g,

            x,

            y - h,

            w,

            h,

            "#E9D6BF"

        );

        /* ESQUINAS DE MADERA */

        g.rect(

            x,

            y - h,

            4, h,

            colors.wood

        );

        g.rect(

            x + w - 4,

            y - h,

            4, h,

            colors.wood

        );

        /* CHIMENEA */

        chimney(

            g,

            x + 78,

            y - h - 37

        );

        /* TEJADO ROSADO */

        cottageRoof(

            g,

            x,

            y - h - 42,

            w,

            45,

            "#B77C8D"

        );

        /* VENTANA DEL ÁTICO */

        g.circle(

            x + 52,

            y - h - 19,

            9,

            colors.woodDark

        );

        g.circle(

            x + 52,

            y - h - 19,

            7,

            colors.warmLight

        );

        g.rect(

            x + 51,

            y - h - 25,

            2, 12,

            colors.woodDark

        );

        g.rect(

            x + 46,

            y - h - 20,

            12, 2,

            colors.woodDark

        );

        /* VENTANAS */

        window(

            g,

            x + 10,

            y - 49,

            23, 28,

            {

                lit: true,

                curtains: true

            }

        );

        window(

            g,

            x + 71,

            y - 49,

            23, 28,

            {

                lit: true,

                curtains: true

            }

        );

        /* JARDINERAS */

        flowerBox(

            g,

            x + 8,

            y - 19,

            27

        );

        flowerBox(

            g,

            x + 69,

            y - 19,

            27

        );

        /* PUERTA */

        door(

            g,

            x + 40,

            y - 39,

            24,

            39,

            "#98586E"

        );

        /* LETRERO */

        sign(

            g,

            x + 22,

            y - 66,

            60,

            "EL ROSAL"

        );

        /* ROSAS TREPADORAS */

        climbingRoses(

            g,

            x + 4,

            y - 2,

            49,

            8

        );

        climbingRoses(

            g,

            x + w - 4,

            y - 2,

            40,

            16

        );

        /* MACETAS */

        flowerPot(g, x + 28, y + 1);

        flowerPot(g, x + 78, y + 1, "white");

        /* HUMO */

        smoke(

            g,

            x + 84,

            y - h - 40,

            time

        );

    }

    /* ======================================
       THE PASTELERÍA
       MINIJUEGO: SWEET ROYAL LUDO
    ====================================== */

    function bakery(g, x, y, time = 0) {

        const w = 128;

        const h = 86;

        g.ellipse(

            x + w / 2,

            y + 4,

            72, 9,

            "#788064"

        );

        /* FACHADA */

        brickWall(

            g,

            x,

            y - h,

            w,

            h,

            "#E4D1B8"

        );

        /* CHIMENEA */

        chimney(

            g,

            x + 96,

            y - h - 36

        );

        /* TEJADO BORGOÑA */

        shopRoof(

            g,

            x,

            y - h - 28,

            w,

            30,

            colors.burgundy

        );

        /* MOLDURAS */

        g.rect(

            x,

            y - h,

            5, h,

            colors.wood

        );

        g.rect(

            x + w - 5,

            y - h,

            5, h,

            colors.wood

        );

        /* LETRERO PRINCIPAL */

        sign(

            g,

            x + 14,

            y - 81,

            100,

            "PASTELERÍA"

        );

        /* VENTANAS SUPERIORES */

        window(

            g,

            x + 18,

            y - 61,

            21, 19,

            { lit: true }

        );

        window(

            g,

            x + 89,

            y - 61,

            21, 19,

            { lit: true }

        );

        /* DECORACIÓN CENTRAL */

        g.circle(

            x + 64,

            y - 52,

            9,

            colors.gold

        );

        g.circle(

            x + 64,

            y - 52,

            7,

            colors.burgundy

        );

        cupcake(

            g,

            x + 64,

            y - 49,

            colors.roseLight

        );

        /* ESCAPARATES */

        bakeryWindow(

            g,

            x + 8,

            y - 35,

            35, 30

        );

        bakeryWindow(

            g,

            x + 85,

            y - 35,

            35, 30

        );

        /* PUERTA CENTRAL */

        door(

            g,

            x + 50,

            y - 37,

            28, 37,

            colors.burgundy

        );

        /* TOLDO */

        awning(

            g,

            x + 4,

            y - 46,

            w - 8,

            colors.rose

        );

        /* MACETAS */

        flowerPot(g, x - 3, y);

        flowerPot(g, x + w + 3, y);

        /* HUMO */

        smoke(

            g,

            x + 102,

            y - h - 39,

            time

        );

    }

    /* ======================================
       CUADROS EN MINIATURA
    ====================================== */

    function miniaturePainting(g, x, y, w, h, type) {

        g.rect(

            x,

            y,

            w,

            h,

            colors.woodDark

        );

        g.rect(

            x + 1,

            y + 1,

            w - 2,

            h - 2,

            colors.gold

        );

        g.rect(

            x + 3,

            y + 3,

            w - 6,

            h - 6,

            colors.ivory

        );

        const cx = x + Math.floor(w / 2);

        const cy = y + Math.floor(h / 2);

        if (type === "flower") {

            g.line(

                cx,

                cy + 4,

                cx,

                cy - 3,

                colors.olive

            );

            g.circle(

                cx,

                cy - 3,

                3,

                colors.rose

            );

            g.pixel(

                cx,

                cy - 3,

                colors.goldLight

            );

        } else {

            g.rect(

                x + 3,

                cy,

                w - 6,

                h - 3 - Math.floor(h / 2),

                colors.olive

            );

            g.polygon([

                [x + 3, cy + 1],

                [cx, y + 4],

                [x + w - 3, cy + 1]

            ], "#899573");

            g.circle(

                x + w - 6,

                y + 6,

                2,

                colors.goldLight

            );

        }

    }

    /* ======================================
       THE GALERÍA REAL
       MINIJUEGO: ROMPECABEZAS
    ====================================== */

    function gallery(g, x, y) {

        const w = 120;

        const h = 83;

        g.ellipse(

            x + w / 2,

            y + 3,

            69, 9,

            "#788064"

        );

        /* PAREDES */

        brickWall(

            g,

            x,

            y - h,

            w,

            h,

            "#E8DCC7"

        );

        /* TEJADO */

        shopRoof(

            g,

            x,

            y - h - 25,

            w,

            28,

            "#69545F"

        );

        /* FRONTÓN */

        g.polygon([

            [x + 32, y - h],

            [x + 60, y - h - 24],

            [x + 88, y - h]

        ], colors.gold);

        g.polygon([

            [x + 37, y - h - 2],

            [x + 60, y - h - 20],

            [x + 83, y - h - 2]

        ], colors.cream);

        /* MEDALLÓN */

        g.circle(

            x + 60,

            y - h - 9,

            6,

            colors.burgundy

        );

        g.heart(

            x + 60,

            y - h - 9,

            1,

            colors.goldLight

        );

        /* LETRERO */

        sign(

            g,

            x + 12,

            y - 78,

            96,

            "GALERÍA REAL"

        );

        /* COLUMNAS */

        [5, 43, 72, 110].forEach(offset => {

            g.rect(

                x + offset,

                y - 58,

                5, 58,

                "#C7B9A1"

            );

            g.rect(

                x + offset + 1,

                y - 58,

                2, 58,

                colors.ivory

            );

            g.rect(

                x + offset - 2,

                y - 60,

                9, 4,

                colors.gold

            );

            g.rect(

                x + offset - 2,

                y - 4,

                9, 4,

                colors.gold

            );

        });

        /* VENTANAS */

        window(

            g,

            x + 14,

            y - 54,

            24, 19,

            { lit: true }

        );

        window(

            g,

            x + 82,

            y - 54,

            24, 19,

            { lit: true }

        );

        /* CUADROS DEL ESCAPARATE */

        miniaturePainting(

            g,

            x + 14,

            y - 29,

            24, 24,

            "flower"

        );

        miniaturePainting(

            g,

            x + 82,

            y - 29,

            24, 24,

            "landscape"

        );

        /* PUERTA */

        door(

            g,

            x + 49,

            y - 40,

            22, 40,

            "#69545F"

        );

        /* FLORES */

        flowerBox(

            g,

            x + 12,

            y - 32,

            28

        );

        flowerBox(

            g,

            x + 80,

            y - 32,

            28

        );

        flowerPot(

            g,

            x - 4,

            y,

            "white"

        );

        flowerPot(

            g,

            x + w + 4,

            y,

            "white"

        );

    }

    /* ======================================
       THE BOUTIQUE
    ====================================== */

    function boutique(g, x, y) {

        const w = 102;

        const h = 72;

        g.ellipse(

            x + w / 2,

            y + 4,

            59, 8,

            "#788064"

        );

        /* FACHADA ROSA ANTIGUO */

        brickWall(

            g,

            x,

            y - h,

            w,

            h,

            "#D9B6B6"

        );

        /* TEJADO CHOCOLATE */

        shopRoof(

            g,

            x,

            y - h - 25,

            w,

            28,

            colors.woodDark

        );

        /* LETRERO */

        sign(

            g,

            x + 7,

            y - 67,

            88,

            "BOUTIQUE"

        );

        /* ESCAPARATES */

        window(

            g,

            x + 7,

            y - 39,

            29, 32,

            { lit: true }

        );

        window(

            g,

            x + 66,

            y - 39,

            29, 32,

            { lit: true }

        );

        /* SOMBRERITO EN EXPOSICIÓN */

        g.ellipse(

            x + 21,

            y - 19,

            10, 3,

            colors.gold

        );

        g.roundedRect(

            x + 15,

            y - 28,

            12, 10,

            3,

            colors.goldLight

        );

        g.rect(

            x + 15,

            y - 21,

            12, 2,

            colors.burgundy

        );

        /* COLLAR DE PERLAS */

        for (let i = -3; i <= 3; i++) {

            g.circle(

                x + 80 + i * 2,

                y - 19 - Math.abs(i),

                1,

                colors.ivory

            );

        }

        /* PUERTA */

        door(

            g,

            x + 40,

            y - 37,

            22, 37,

            colors.burgundy

        );

        /* TOLDO ROSADO */

        awning(

            g,

            x + 3,

            y - 48,

            w - 6,

            "#B77C8D"

        );

        /* ENREDADERAS */

        climbingRoses(

            g,

            x,

            y,

            49,

            20

        );

        climbingRoses(

            g,

            x + w,

            y,

            45,

            24

        );

        /* MACETAS */

        flowerPot(g, x + 27, y);

        flowerPot(g, x + 77, y, "white");

    }

    /* ======================================
       FUENTE DE LOS DESEOS
    ====================================== */

    function wishingFountain(g, x, y, time = 0) {

        /* SOMBRA */

        g.ellipse(

            x,

            y + 3,

            36, 10,

            "#788064"

        );

        /* BASE DE PIEDRA */

        g.ellipse(

            x,

            y,

            32, 13,

            "#9E917F"

        );

        g.ellipse(

            x,

            y - 4,

            31, 12,

            "#D3C6AF"

        );

        g.ellipse(

            x,

            y - 6,

            27, 9,

            "#A99A80"

        );

        /* AGUA */

        g.ellipse(

            x,

            y - 6,

            24, 7,

            "#8FB0AC"

        );

        /* PEDESTAL */

        g.rect(

            x - 5,

            y - 30,

            10, 23,

            "#BEB099"

        );

        g.rect(

            x - 3,

            y - 30,

            3, 23,

            "#E4D7C0"

        );

        /* PLATO SUPERIOR */

        g.ellipse(

            x,

            y - 30,

            15, 5,

            "#A99A80"

        );

        g.ellipse(

            x,

            y - 33,

            15, 5,

            "#E4D7C0"

        );

        g.ellipse(

            x,

            y - 33,

            11, 3,

            "#8FB0AC"

        );

        /* CORAZÓN DORADO */

        g.heart(

            x,

            y - 43,

            2,

            colors.gold

        );

        /* GOTITAS DE AGUA */

        for (let i = 0; i < 12; i++) {

            const phase =

                (time * 1.8 + i / 12) % 1;

            const direction = i % 2 === 0

                ? -1

                : 1;

            const px = x + Math.round(

                direction * phase * 19

            );

            const py = y - 34 + Math.round(

                phase * phase * 28

            );

            g.rect(

                px,

                py,

                1, 2,

                "#D0E4DE"

            );

        }

        /* REFLEJOS */

        for (let i = 0; i < 4; i++) {

            g.rect(

                x - 18 + i * 11,

                y - 5 + Math.round(

                    Math.sin(time * 2 + i)

                ),

                5, 1,

                "#D0E4DE"

            );

        }

    }

    /* ======================================
       ARCO DEL JARDÍN
    ====================================== */

    function gardenArch(g, x, y) {

        const w = 40;

        const h = 45;

        /* POSTES */

        g.rect(

            x,

            y - h,

            4, h,

            colors.woodDark

        );

        g.rect(

            x + w,

            y - h,

            4, h,

            colors.woodDark

        );

        g.rect(

            x + 1,

            y - h,

            2, h,

            colors.woodLight

        );

        g.rect(

            x + w + 1,

            y - h,

            2, h,

            colors.woodLight

        );

        /* ARCO SUPERIOR */

        for (let i = 0; i <= 20; i++) {

            const angle = Math.PI * i / 20;

            const px = x + 22 +

                Math.round(Math.cos(angle) * 21);

            const py = y - h -

                Math.round(Math.sin(angle) * 13);

            g.circle(

                px,

                py,

                2,

                colors.woodDark

            );

            g.pixel(

                px,

                py - 1,

                colors.woodLight

            );

        }

        /* ROSAS */

        climbingRoses(

            g,

            x + 2,

            y,

            h + 3,

            15

        );

        climbingRoses(

            g,

            x + w + 2,

            y,

            h + 3,

            18

        );

        for (let i = 0; i < 7; i++) {

            const px = x + 6 + i * 5;

            const py = y - h - 5 -

                Math.round(

                    Math.sin(i / 6 * Math.PI) * 8

                );

            g.circle(

                px,

                py,

                4,

                colors.greenDark

            );

            g.circle(

                px,

                py - 1,

                3,

                colors.rose

            );

            g.circle(

                px,

                py - 2,

                2,

                colors.roseLight

            );

        }

    }

    /* ======================================
       FUNCIONES PÚBLICAS
    ====================================== */

    return {

        colors,

        brickWall,

        cottageRoof,

        shopRoof,

        chimney,

        smoke,

        window,

        flowerBox,

        door,

        flowerPot,

        climbingRoses,

        sign,

        awning,

        cupcake,

        cake,

        bakeryWindow,

        miniaturePainting,

        cottage,

        bakery,

        gallery,

        boutique,

        wishingFountain,

        gardenArch

    };

})();