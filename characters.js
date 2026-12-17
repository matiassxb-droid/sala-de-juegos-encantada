/* ==============================================
   LA SALA DE JUEGOS ENCANTADA
   LITTLE BUNNIES — VINTAGE COLLECTION V3
============================================== */

const BunnyCharacters = (() => {

    /* ==========================================
       COLECCIÓN DE PELAJES
    ========================================== */

    const furs = {

        ivory: {
            name: "Marfil",
            light: "#FFFDF6",
            base: "#FFF4E5",
            middle: "#EDE0D5",
            shadow: "#D4C1BA",
            outline: "#A38B88"
        },

        white: {
            name: "Blanco",
            light: "#FFFFFF",
            base: "#FFFDF9",
            middle: "#EDE7E5",
            shadow: "#D6CBCD",
            outline: "#A69A9D"
        },

        cream: {
            name: "Crema",
            light: "#FFF4DD",
            base: "#F2E2C8",
            middle: "#E4D0B5",
            shadow: "#C9B095",
            outline: "#9D826C"
        },

        brown: {
            name: "Avellana",
            light: "#D8B69A",
            base: "#C39B7D",
            middle: "#AD8468",
            shadow: "#94705A",
            outline: "#795A49"
        },

        gray: {
            name: "Gris perla",
            light: "#EAE3E1",
            base: "#D6CDCC",
            middle: "#C4B8BA",
            shadow: "#A99A9E",
            outline: "#8B7C82"
        }

    };

    /* ==========================================
       COLECCIÓN DE MOÑITOS
    ========================================== */

    const bows = {

        none: {
            name: "Sin moñito"
        },

        rose: {
            name: "Rosa antiguo",
            base: "#C18D9A",
            light: "#EED0D4",
            dark: "#98586E"
        },

        burgundy: {
            name: "Borgoña",
            base: "#591D35",
            light: "#98576A",
            dark: "#361421"
        },

        cream: {
            name: "Vainilla",
            base: "#E4CEA0",
            light: "#FFF4E5",
            dark: "#B49A68"
        },

        brown: {
            name: "Chocolate",
            base: "#88634F",
            light: "#B18B70",
            dark: "#49302B"
        },

        olive: {
            name: "Verde oliva",
            base: "#788064",
            light: "#BEC5A5",
            dark: "#555D43"
        },

        floral: {
            name: "Rosa floral",
            base: "#EED0D4",
            light: "#FFF4E5",
            dark: "#B77C8D"
        }

    };

    /* ==========================================
       SOMBRERITOS
    ========================================== */

    const hats = {

        none: {
            name: "Sin sombrero"
        },

        beret: {
            name: "Boina francesa"
        },

        straw: {
            name: "Sombrero de jardín"
        },

        chef: {
            name: "Gorrito de pastelero"
        }

    };

    /* ==========================================
       ACCESORIOS
    ========================================== */

    const accessories = {
 bride:{name:"Vestido de novia"}, groom:{name:"Traje de novio"},

        none: {
            name: "Sin accesorio"
        },

        pearls: {
            name: "Collar de perlas"
        },

        scarf: {
            name: "Pañuelo borgoña"
        },

        flower: {
            name: "Rosita antigua"
        },

        apron: {
            name: "Delantal vintage"
        }

    };

    const collections = {

        fur: furs,
        bow: bows,
        hat: hats,
        accessory: accessories

    };

    /* ==========================================
       CREAR PERSONAJE
    ========================================== */

    function create(options = {}) {

        const theme = options.theme || "rose";

        return {

            name: options.name || "Bunny",

            theme,

            expression: "neutral",

            action: "idle",

            direction: 1,

            moving: false,

            expressionTime: 0,

            animationOffset: Math.random() * 10,

            appearance: {

                fur: theme === "rose"
                    ? "ivory"
                    : "cream",

                bow: theme === "rose"
                    ? "rose"
                    : "burgundy",

                hat: "none",

                accessory: "none"

            },

            renderer: PixelEngine.create(96, 96)

        };

    }

    /* ==========================================
       OREJITAS SUAVES Y REDONDEADAS
    ========================================== */

    function drawEar(g, x, y, tilt, height, fur) {

        const topX = x + tilt;

        const topY = y - height;

        // Contorno exterior

        for (let i = 0; i <= 16; i++) {

            const t = i / 16;

            const px = x + (topX - x) * t;

            const py = y + (topY - y) * t;

            const radius =
                5 + Math.sin(t * Math.PI);

            g.circle(
                Math.round(px),
                Math.round(py),
                radius,
                fur.outline
            );

        }

        // Pelaje

        for (let i = 0; i <= 16; i++) {

            const t = i / 16;

            const px = x + (topX - x) * t;

            const py = y + (topY - y) * t;

            const radius =
                4 + Math.sin(t * Math.PI);

            g.circle(
                Math.round(px),
                Math.round(py),
                radius,
                fur.base
            );

        }

        // Interior rosado

        for (let i = 0; i <= 12; i++) {

            const t = i / 12;

            const px = x + (topX - x) * t;

            const py =
                y - 3 + (topY - y + 6) * t;

            g.circle(
                Math.round(px),
                Math.round(py),
                2.5,
                "#D9A5B1"
            );

        }

        // Luz interior

        g.ellipse(
            topX - 1,
            topY + 4,
            1,
            3,
            "#EBC1C9"
        );

    }

    /* ==========================================
       COLITA ESPONJOSA
    ========================================== */

    function drawTail(g, x, y, fur) {

        g.circle(
            x, y,
            7,
            fur.outline
        );

        g.circle(
            x, y,
            6,
            fur.middle
        );

        g.circle(
            x - 2, y - 2,
            4,
            fur.base
        );

        g.circle(
            x + 2, y - 3,
            4,
            fur.base
        );

        g.circle(
            x - 3, y - 3,
            2,
            fur.light
        );

    }

    /* ==========================================
       PATITAS REDONDITAS
    ========================================== */

    function drawFoot(g, x, y, fur) {

        g.ellipse(
            x, y,
            5, 4,
            fur.outline
        );

        g.ellipse(
            x, y,
            4, 3,
            fur.middle
        );

        g.ellipse(
            x, y - 1,
            4, 2,
            fur.base
        );

        g.pixel(
            x - 1,
            y + 1,
            fur.shadow
        );

    }

    /* ==========================================
       CUERPO REDONDO Y ESPONJOSO
    ========================================== */

    function drawBody(g, x, y, fur, sleeping) {

        const width = sleeping ? 34 : 31;

        const height = sleeping ? 18 : 25;

        // Contorno general

        g.ellipse(
            x, y,
            width,
            height,
            fur.outline
        );

        // Sombra inferior

        g.ellipse(
            x, y,
            width - 1,
            height - 1,
            fur.shadow
        );

        // Tonalidad intermedia

        g.ellipse(
            x, y - 2,
            width - 2,
            height - 3,
            fur.middle
        );

        // Pelaje principal

        g.ellipse(
            x - 1, y - 3,
            width - 3,
            height - 4,
            fur.base
        );

        // Iluminación delicada

        g.ellipse(
            x - 8,
            y - 11,
            12, 5,

            PixelEngine.mix(
                fur.base,
                fur.light,
                .35
            )
        );

        // Mechoncitos inferiores

        for (let i = 0; i < 5; i++) {

            const px = x - 16 + i * 7;

            const py =
                y + height - 4 -
                Math.abs(i - 2);

            g.ellipse(
                px, py,
                4, 2,
                fur.middle
            );

        }

        // Textura suave del pelaje

        const rng =
            PixelEngine.seededRandom(42);

        for (let i = 0; i < 32; i++) {

            const px = Math.round(
                x - 24 + rng() * 48
            );

            const py = Math.round(
                y + 4 + rng() * 12
            );

            const dx =
                (px - x) / (width - 3);

            const dy =
                (py - y) / (height - 2);

            if (dx * dx + dy * dy < .8) {

                g.pixel(
                    px,
                    py,

                    PixelEngine.mix(
                        fur.base,
                        fur.middle,
                        .65
                    )
                );

            }

        }

    }

    /* ==========================================
       CABECITA INTEGRADA
    ========================================== */

    function drawHead(g, x, y, fur) {

        // Contorno de la cabecita

        g.ellipse(
            x, y,
            25, 22,
            fur.outline
        );

        // Pelaje principal

        g.ellipse(
            x, y,
            24, 21,
            fur.base
        );

        // Integración entre cabeza y cuerpo

        g.ellipse(
            x - 3,
            y + 8,
            25, 16,
            fur.base
        );

        g.ellipse(
            x - 10,
            y + 3,
            17, 14,
            fur.base
        );

        // Mejillas esponjosas

        g.ellipse(
            x - 17,
            y + 7,
            7, 8,
            fur.base
        );

        g.ellipse(
            x + 17,
            y + 7,
            7, 8,
            fur.base
        );

        // Luz suave

        g.ellipse(
            x - 7,
            y - 13,
            9, 4,

            PixelEngine.mix(
                fur.base,
                fur.light,
                .35
            )
        );

    }

    /* ==========================================
       OJITOS NEGROS Y OVALADOS
    ========================================== */

    function eye(g, x, y, size = 2) {

        const width = size === 3 ? 7 : 5;

        const height = size === 3 ? 9 : 7;

        g.roundedRect(

            x - Math.floor(width / 2),

            y - Math.floor(height / 2),

            width,

            height,

            2,

            "#302229"

        );

        // Reflejo delicado

        g.pixel(
            x - 1,
            y - 2,
            "#D8C4CA"
        );

    }

    /* ==========================================
       OJITOS CERRADOS
    ========================================== */

    function closedEye(g, x, y, sleeping = false) {

        if (sleeping) {

            g.line(
                x - 3, y - 1,
                x, y + 1,
                "#594049"
            );

            g.line(
                x, y + 1,
                x + 3, y - 1,
                "#594049"
            );

        } else {

            g.line(
                x - 3, y + 1,
                x, y - 1,
                "#594049"
            );

            g.line(
                x, y - 1,
                x + 3, y + 1,
                "#594049"
            );

        }

    }

    /* ==========================================
       MEJILLAS ROSADAS
    ========================================== */

    function blush(g, x, y, intense = false) {

        const color = intense

            ? "#E29AA9"

            : "#EBC0C6";

        g.ellipse(
            x, y,
            5, 3,
            color
        );

        g.pixel(
            x - 2,
            y,
            "#D99AA7"
        );

        g.pixel(
            x + 1,
            y,
            "#D99AA7"
        );

        g.pixel(
            x - 1,
            y - 1,
            "#F5D6D8"
        );

    }

    /* ==========================================
       EXPRESIONES FACIALES
    ========================================== */

    function drawFace(g, x, y, bunny, time) {

        const expression = bunny.expression;

        const blinking =
            time % 4.8 > 4.62;

        const spontaneousSmile =

            expression === "neutral" &&

            time % 18 > 16.8;

        const affectionate = [

            "love",
            "happy",
            "shy",
            "excited"

        ].includes(expression);

        blush(
            g,
            x - 15,
            y + 5,
            affectionate
        );

        blush(
            g,
            x + 15,
            y + 5,
            affectionate
        );

        /* OJITOS CERRADOS */

        if (

            blinking ||

            spontaneousSmile ||

            expression === "happy" ||

            expression === "sleeping" ||

            expression === "excited" ||

            expression === "love"

        ) {

            closedEye(
                g,
                x - 10,
                y,
                expression === "sleeping"
            );

            closedEye(
                g,
                x + 10,
                y,
                expression === "sleeping"
            );

        }

        /* SORPRESA */

        else if (expression === "surprised") {

            eye(g, x - 10, y, 3);

            eye(g, x + 10, y, 3);

        }

        /* TRISTEZA */

        else if (expression === "sad") {

            eye(g, x - 10, y + 1);

            eye(g, x + 10, y + 1);

            g.line(
                x - 13, y - 4,
                x - 8, y - 6,
                "#A38B88"
            );

            g.line(
                x + 8, y - 6,
                x + 13, y - 4,
                "#A38B88"
            );

            g.ellipse(
                x + 13,
                y + 7,
                1, 3,
                "#A7C3CB"
            );

        }

        /* ENOJO */

        else if (expression === "angry") {

            eye(g, x - 10, y);

            eye(g, x + 10, y);

            g.line(
                x - 13, y - 5,
                x - 7, y - 3,
                "#594049"
            );

            g.line(
                x + 7, y - 3,
                x + 13, y - 5,
                "#594049"
            );

        }

        /* PENSATIVO */

        else if (expression === "thinking") {

            eye(g, x - 8, y - 2);

            eye(g, x + 12, y - 2);

        }

        /* TÍMIDO */

        else if (expression === "shy") {

            eye(g, x - 10, y + 2);

            eye(g, x + 10, y + 2);

        }

        /* EXPRESIÓN NORMAL */

        else {

            const look =

                expression === "neutral"

                    ? Math.round(
                        Math.sin(time * .6)
                    )

                    : 0;

            eye(
                g,
                x - 10 + look,
                y
            );

            eye(
                g,
                x + 10 + look,
                y
            );

        }

        /* NARICITA */

        const noseMovement =

            expression === "neutral" &&

            time % 7 > 6.6

                ? 1

                : 0;

        g.rect(
            x - 1,
            y + 4 - noseMovement,
            3, 1,
            "#C58E9C"
        );

        g.pixel(
            x,
            y + 5 - noseMovement,
            "#B87987"
        );

        /* BOQUITA */

        if (expression === "surprised") {

            g.ellipse(
                x, y + 8,
                2, 2,
                "#79515D"
            );

        } else if (

            expression === "sad" ||

            expression === "angry"

        ) {

            g.line(
                x - 2, y + 9,
                x, y + 7,
                "#98767D"
            );

            g.line(
                x, y + 7,
                x + 2, y + 9,
                "#98767D"
            );

        } else if (expression === "eating") {

            const chewing =

                Math.sin(time * 12) > 0

                    ? 2

                    : 1;

            g.ellipse(
                x,
                y + 7,
                2,
                chewing,
                "#98767D"
            );

        } else {

            g.pixel(
                x,
                y + 6,
                "#98767D"
            );

            g.pixel(
                x - 1,
                y + 7,
                "#98767D"
            );

            g.pixel(
                x + 1,
                y + 7,
                "#98767D"
            );

            g.pixel(
                x - 2,
                y + 6,
                "#98767D"
            );

            g.pixel(
                x + 2,
                y + 6,
                "#98767D"
            );

        }

    }

    /* ==========================================
       MOÑITOS VINTAGE
    ========================================== */

    function drawBow(g, x, y, key) {

        if (key === "none") return;

        const bow = bows[key] || bows.rose;

        // Lado izquierdo

        g.polygon([

            [x, y],

            [x - 6, y - 5],

            [x - 9, y - 3],

            [x - 8, y + 4],

            [x - 5, y + 5]

        ], bow.dark);

        // Lado derecho

        g.polygon([

            [x, y],

            [x + 6, y - 5],

            [x + 9, y - 3],

            [x + 8, y + 4],

            [x + 5, y + 5]

        ], bow.dark);

        // Tela interior

        g.polygon([

            [x - 1, y],

            [x - 7, y - 3],

            [x - 6, y + 3]

        ], bow.base);

        g.polygon([

            [x + 1, y],

            [x + 7, y - 3],

            [x + 6, y + 3]

        ], bow.base);

        // Cintas cortitas

        g.polygon([

            [x - 2, y + 2],

            [x - 5, y + 7],

            [x - 2, y + 6],

            [x, y + 3]

        ], bow.dark);

        g.polygon([

            [x + 2, y + 2],

            [x + 5, y + 7],

            [x + 2, y + 6],

            [x, y + 3]

        ], bow.base);

        // Pliegues

        g.line(
            x - 6, y - 2,
            x - 3, y,
            bow.light
        );

        g.line(
            x + 6, y - 2,
            x + 3, y,
            bow.light
        );

        // Nudo central

        g.circle(
            x, y,
            3,
            bow.dark
        );

        g.circle(
            x, y,
            2,
            bow.base
        );

        g.pixel(
            x - 1,
            y - 1,
            bow.light
        );

        // Estampado floral

        if (key === "floral") {

            g.pixel(
                x - 6,
                y - 1,
                "#B77C8D"
            );

            g.pixel(
                x - 5,
                y + 2,
                "#788064"
            );

            g.pixel(
                x + 6,
                y - 1,
                "#B77C8D"
            );

            g.pixel(
                x + 5,
                y + 2,
                "#788064"
            );

        }

    }

    /* ==========================================
       SOMBRERITOS VINTAGE
    ========================================== */

    function drawHat(g, x, y, key) {

        /* BOINA FRANCESA */

        if (key === "beret") {

            g.ellipse(
                x, y,
                15, 6,
                "#361421"
            );

            g.ellipse(
                x - 1, y - 1,
                13, 5,
                "#591D35"
            );

            g.ellipse(
                x - 4, y - 3,
                7, 2,
                "#98576A"
            );

            g.rect(
                x - 1, y - 8,
                3, 4,
                "#591D35"
            );

        }

        /* SOMBRERO DE PAJA */

        if (key === "straw") {

            g.ellipse(
                x, y + 3,
                18, 5,
                "#82663F"
            );

            g.ellipse(
                x, y + 2,
                17, 4,
                "#D8BD86"
            );

            g.roundedRect(
                x - 10, y - 10,
                20, 13, 5,
                "#B49A68"
            );

            g.roundedRect(
                x - 9, y - 9,
                18, 11, 4,
                "#E4CEA0"
            );

            g.rect(
                x - 10, y - 1,
                20, 3,
                "#591D35"
            );

            g.flower(
                x + 9, y - 2,
                "#C18D9A",
                2
            );

        }

        /* GORRITO DE PASTELERO */

        if (key === "chef") {

            g.roundedRect(
                x - 11, y - 6,
                22, 11, 3,
                "#CBB8B7"
            );

            g.circle(
                x - 8, y - 9,
                7,
                "#FFF4E5"
            );

            g.circle(
                x + 8, y - 9,
                7,
                "#FFF4E5"
            );

            g.circle(
                x, y - 14,
                9,
                "#FFF9EF"
            );

            g.rect(
                x - 10, y - 1,
                20, 5,
                "#E7DAD4"
            );

        }

    }

    /* ==========================================
       ACCESORIOS DEL CONEJITO
    ========================================== */

    function drawAccessory(g, x, y, key) {
 if(key==="bride"){g.polygon([[x-10,y-3],[x+10,y-3],[x+23,y+28],[x-23,y+28]],"#fff4e5");g.rect(x-10,y+5,20,4,"#c18d9a");g.heart(x,y+2,4,"#c18d9a");} if(key==="groom"){g.polygon([[x-15,y-3],[x+15,y-3],[x+19,y+23],[x-19,y+23]],"#49302b");g.polygon([[x-7,y-3],[x+7,y-3],[x,y+16]],"#fff4e5");g.rect(x-7,y,14,4,"#591d35");}

        /* COLLAR DE PERLAS */

        if (key === "pearls") {

            for (let i = -3; i <= 3; i++) {

                const py =
                    y + 4 - Math.abs(i);

                g.circle(
                    x + i * 4,
                    py,
                    2,
                    "#BDA88F"
                );

                g.circle(
                    x + i * 4,
                    py - 1,
                    1,
                    "#FFF9EF"
                );

            }

        }

        /* PAÑUELITO */

        if (key === "scarf") {

            g.ellipse(
                x, y,
                15, 4,
                "#361421"
            );

            g.ellipse(
                x, y - 1,
                14, 3,
                "#783047"
            );

            g.polygon([

                [x + 5, y],

                [x + 13, y + 3],

                [x + 9, y + 12],

                [x + 4, y + 8]

            ], "#591D35");

        }

        /* ROSITA ANTIGUA */

        if (key === "flower") {

            g.leaf(
                x + 10,
                y - 36,
                "#788064",
                3
            );

            g.flower(
                x + 15,
                y - 39,
                "#B77C8D",
                3
            );

        }

        /* DELANTAL */

        if (key === "apron") {

            g.roundedRect(
                x - 11, y - 1,
                22, 15, 4,
                "#B77C8D"
            );

            g.roundedRect(
                x - 9, y + 1,
                18, 12, 3,
                "#EED0D4"
            );

            g.roundedRect(
                x - 5, y + 6,
                10, 6, 2,
                "#FFF4E5"
            );

            g.pixel(
                x,
                y + 8,
                "#98586E"
            );

        }

    }

    /* ==========================================
       PEQUEÑA FRESA
    ========================================== */

    function drawStrawberry(g, x, y) {

        // Silueta

        g.polygon([

            [x - 5, y - 3],

            [x + 5, y - 3],

            [x + 4, y + 3],

            [x, y + 7],

            [x - 4, y + 3]

        ], "#7E203B");

        // Fruta

        g.polygon([

            [x - 4, y - 2],

            [x + 4, y - 2],

            [x + 3, y + 3],

            [x, y + 6],

            [x - 3, y + 3]

        ], "#BC5269");

        // Semillitas

        g.pixel(
            x - 2,
            y,
            "#F5E4C6"
        );

        g.pixel(
            x + 2,
            y + 1,
            "#F5E4C6"
        );

        g.pixel(
            x,
            y + 3,
            "#F5E4C6"
        );

        // Hojitas

        g.line(
            x - 4, y - 4,
            x + 4, y - 4,
            "#555D43",
            2
        );

        g.line(
            x, y - 3,
            x + 1, y - 7,
            "#788064",
            2
        );

    }

    /* ==========================================
       EFECTOS DE LAS EMOCIONES
    ========================================== */

    function drawEffects(g, bunny, time) {

        const float = Math.round(
            Math.sin(time * 3) * 3
        );

        /* CARIÑO */

        if (bunny.expression === "love") {

            g.heart(
                10,
                25 + float,
                1,
                "#C18D9A"
            );

            g.heart(
                77,
                12 - float,
                2,
                "#98586E"
            );

        }

        /* FELICIDAD */

        if (bunny.expression === "excited") {

            g.sparkle(
                13,
                28 + float,
                3,
                "#E4CEA0"
            );

            g.sparkle(
                83,
                21 - float,
                4,
                "#E4CEA0"
            );

        }

        /* DURMIENDO */

        if (bunny.expression === "sleeping") {

            g.ctx.fillStyle = "#98586E";

            g.ctx.font = "bold 9px monospace";

            g.ctx.fillText(
                "z",
                75,
                30 + float
            );

            g.ctx.font = "bold 12px monospace";

            g.ctx.fillText(
                "Z",
                83,
                18 + float
            );

        }

        /* SORPRESA */

        if (bunny.expression === "surprised") {

            g.rect(
                81, 15,
                2, 7,
                "#98586E"
            );

            g.rect(
                81, 24,
                2, 2,
                "#98586E"
            );

        }

        /* PENSATIVO */

        if (bunny.expression === "thinking") {

            g.circle(
                77, 24,
                2,
                "#D9C5AB"
            );

            g.circle(
                82, 18,
                3,
                "#F1E3CE"
            );

            g.ellipse(
                84, 10,
                9, 6,
                "#F1E3CE"
            );

            g.pixel(
                80, 10,
                "#796267"
            );

            g.pixel(
                84, 10,
                "#796267"
            );

            g.pixel(
                88, 10,
                "#796267"
            );

        }

    }

    /* ==========================================
       RENDERIZAR CONEJITO
    ========================================== */

    function render(bunny, time = 0) {

        const g = bunny.renderer;

        const appearance = bunny.appearance;

        const fur =
            furs[appearance.fur] || furs.ivory;

        const sleeping =
            bunny.expression === "sleeping";

        time += bunny.animationOffset;

        g.clear();

        /* RESPIRACIÓN */

        const breath = Math.round(
            Math.sin(time * 2.3)
        );

        /* SALTITOS */

        let jump = 0;

        if (

            bunny.action === "jump" ||

            bunny.expression === "excited"

        ) {

            jump = Math.round(

                Math.abs(
                    Math.sin(time * 6)
                ) * 6

            );

        }

        /* PEQUEÑO SALTO ESPONTÁNEO */

        if (

            bunny.expression === "neutral" &&

            bunny.action === "idle"

        ) {

            const phase = time % 22;

            if (phase > 21.3) {

                jump = Math.round(

                    Math.sin(
                        (phase - 21.3) / .7 *
                        Math.PI
                    ) * 3

                );

            }

        }

        /* POSTURA CORPORAL */

        let crouch = 0;

        if (bunny.expression === "sad") {

            crouch = 3;

        }

        if (sleeping) {

            crouch = 6;

        }

        const bodyY =
            60 + breath - jump + crouch;

        const headY =
            49 + breath - jump + crouch;

        /* SOMBRA DEL SUELO */

        g.shadow(

            48,

            87,

            30 - jump / 2,

            4,

            .17

        );

        /* DIRECCIÓN */

        g.ctx.save();

        if (bunny.direction === -1) {

            g.ctx.translate(96, 0);

            g.ctx.scale(-1, 1);

        }

        /* COLITA */

        drawTail(
            g,
            18,
            bodyY + 6,
            fur
        );

        /* CAMINAR */

        const step = bunny.moving

            ? Math.round(
                Math.sin(time * 12) * 2
            )

            : 0;

        /* PATITAS TRASERAS */

        if (!sleeping) {

            drawFoot(
                g,
                32,
                bodyY + 22 + step,
                fur
            );

            drawFoot(
                g,
                62,
                bodyY + 22 - step,
                fur
            );

        }

        /* CUERPO */

        drawBody(
            g,
            44,
            bodyY,
            fur,
            sleeping
        );

        /* MOVIMIENTO DE OREJITAS */

        let tilt = Math.round(
            Math.sin(time * 2.1) * 2
        );

        let earHeight = 17;

        if (bunny.expression === "sad") {

            tilt = 11;

            earHeight = 9;

        }

        if (sleeping) {

            tilt = 13;

            earHeight = 4;

        }

        if (bunny.expression === "surprised") {

            tilt = 0;

            earHeight = 20;

        }

        /* OREJA IZQUIERDA */

        drawEar(

            g,

            45,

            headY - 15,

            -3 - tilt,

            earHeight,

            fur

        );

        /* OREJA DERECHA */

        drawEar(

            g,

            64,

            headY - 15,

            2 + tilt,

            earHeight,

            fur

        );

        /* CABECITA */

        drawHead(
            g,
            56,
            headY,
            fur
        );

        /* CARITA */

        drawFace(
            g,
            57,
            headY,
            bunny,
            time
        );

        /* ACCESORIOS */

        drawAccessory(

            g,

            55,

            headY + 19,

            appearance.accessory

        );

        /* PATITAS DELANTERAS */

        if (!sleeping) {

            let pawLift = 0;

            if (bunny.expression === "angry") {

                pawLift = Math.round(

                    Math.abs(
                        Math.sin(time * 10)
                    ) * 3

                );

            }

            if (bunny.expression === "shy") {

                pawLift = 10;

            }

            drawFoot(
                g,
                51,
                bodyY + 21 - pawLift - step,
                fur
            );

            drawFoot(
                g,
                68,
                bodyY + 19 + step,
                fur
            );

        }

        /* COMIENDO */

        if (bunny.expression === "eating") {

            drawFoot(
                g,
                51,
                headY + 16,
                fur
            );

            drawFoot(
                g,
                65,
                headY + 16,
                fur
            );

            drawStrawberry(
                g,
                58,
                headY + 15
            );

        }

        /* MOÑITO */

        drawBow(

            g,

            39,

            headY - 18,

            appearance.bow

        );

        /* SOMBRERITO */

        drawHat(

            g,

            56,

            Math.max(24, headY - 22),

            appearance.hat

        );

        g.ctx.restore();

        /* EFECTOS EMOCIONALES */

        drawEffects(
            g,
            bunny,
            time
        );

        return g.canvas;

    }

    /* ==========================================
       PERSONALIZACIÓN
    ========================================== */

    function setAppearance(
        bunny,
        category,
        value
    ) {

        const collection =
            collections[category];

        if (!collection) return false;

        if (!Object.hasOwn(collection, value)) {

            return false;

        }

        bunny.appearance[category] = value;

        return true;

    }

    /* RECORRER ACCESORIOS */

    function cycleAppearance(
        bunny,
        category,
        direction = 1
    ) {

        const collection =
            collections[category];

        if (!collection) return null;

        const keys =
            Object.keys(collection);

        const current = keys.indexOf(
            bunny.appearance[category]
        );

        const next = (

            current +
            direction +
            keys.length

        ) % keys.length;

        setAppearance(

            bunny,

            category,

            keys[next]

        );

        return collection[keys[next]].name;

    }

    /* OBTENER NOMBRE DEL ACCESORIO */

    function getAppearanceName(
        bunny,
        category
    ) {

        const collection =
            collections[category];

        if (!collection) return "";

        const item = collection[
            bunny.appearance[category]
        ];

        return item ? item.name : "";

    }

    /* ==========================================
       GUARDAR APARIENCIA
    ========================================== */

    function saveAppearance(bunny, key) {

        try {

            const data = {

                name: bunny.name,

                appearance: bunny.appearance

            };

            localStorage.setItem(

                "enchanted-bunny-" + key,

                JSON.stringify(data)

            );

            return true;

        } catch (error) {

            console.warn(
                "No se pudo guardar el conejito.",
                error
            );

            return false;

        }

    }

    /* ==========================================
       RECUPERAR APARIENCIA
    ========================================== */

    function loadAppearance(bunny, key) {

        try {

            const saved = localStorage.getItem(

                "enchanted-bunny-" + key

            );

            if (!saved) return false;

            const data = JSON.parse(saved);

            if (

                typeof data.name === "string" &&

                data.name.trim()

            ) {

                bunny.name =
                    data.name.trim().slice(0, 24);

            }

            if (data.appearance) {

                Object.entries(

                    data.appearance

                ).forEach(([category, value]) => {

                    setAppearance(

                        bunny,

                        category,

                        value

                    );

                });

            }

            return true;

        } catch (error) {

            console.warn(
                "No se pudo recuperar el conejito.",
                error
            );

            return false;

        }

    }

    /* ==========================================
       EXPRESIONES Y MOVIMIENTO
    ========================================== */

    function setExpression(bunny, expression) {

        bunny.expression = expression;

        bunny.expressionTime = 0;

    }

    function setAction(bunny, action) {

        bunny.action = action;

        bunny.moving = action === "walk";

    }

    /* ==========================================
       MOSTRAR PERSONAJE
    ========================================== */

    function mount(bunny, target) {

        bunny.renderer.mount(target);

    }

    /* ==========================================
       ANIMACIÓN CONTINUA
    ========================================== */

    function animate(bunny) {

        return PixelEngine.animate(({ time }) => {

            render(bunny, time);

        });

    }

    /* ==========================================
       PERSONAJES PRINCIPALES
    ========================================== */

    const roseBunny = create({

        name: "Rosie",

        theme: "rose"

    });

    const burgundyBunny = create({

        name: "Cherry",

        theme: "burgundy"

    });

    /* ==========================================
       FUNCIONES PÚBLICAS
    ========================================== */

    return {

        create,

        render,

        mount,

        animate,

        setExpression,

        setAction,

        setAppearance,

        cycleAppearance,

        getAppearanceName,

        saveAppearance,

        loadAppearance,

        collections,

        roseBunny,

        burgundyBunny

    };

})();