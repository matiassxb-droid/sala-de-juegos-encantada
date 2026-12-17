/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   THE GALERÍA REAL
   ORIGINAL PIXEL ART COLLECTION
========================================== */

const GalleryIllustrations = (() => {

    const SIZE = 384;

    const C = {

        cream: "#F1E3CE",
        ivory: "#FFF4E5",
        burgundy: "#591D35",
        chocolate: "#49302B",
        rose: "#C18D9A",
        pink: "#DFB4BB",
        lightPink: "#F1D5D8",
        olive: "#788064",
        green: "#657252",
        lightGreen: "#A5AE87",
        gold: "#B49A68",
        sky: "#E9C8C8",
        water: "#8FB0AC"

    };

    /* ======================================
       CIELO ROMÁNTICO
    ====================================== */

    function sky(g, evening = false) {

        g.gradient(
            0, 0, SIZE, 240,
            evening ? "#9C829E" : "#D9B8C4",
            evening ? "#F1C4AC" : "#F5E3CE"
        );

        g.circle(
            300, 66, 29,
            evening ? "#F5D9B0" : "#FFF1D5"
        );

        g.circle(
            300, 66, 24,
            "#FFF0D5"
        );

        cloud(g, 65, 48, 1);
        cloud(g, 180, 85, .8);
        cloud(g, 340, 115, .7);

    }

    function cloud(g, x, y, scale) {

        g.ctx.save();

        g.ctx.translate(x, y);
        g.ctx.scale(scale, scale);

        g.ellipse(0, 0, 35, 9, "#E8CFD0");
        g.ellipse(-15, -6, 18, 10, "#F5E3DE");
        g.ellipse(5, -10, 20, 14, "#F5E3DE");
        g.ellipse(24, -2, 16, 9, "#F5E3DE");

        g.ctx.restore();

    }

    /* ======================================
       MONTAÑAS Y PRADERAS
    ====================================== */

    function landscape(g) {

        g.polygon([

            [0, 200],
            [55, 135],
            [110, 185],
            [175, 125],
            [245, 180],
            [310, 130],
            [384, 190],
            [384, 260],
            [0, 260]

        ], "#A8A68F");

        g.polygon([

            [0, 220],
            [65, 178],
            [130, 208],
            [205, 165],
            [290, 205],
            [350, 175],
            [384, 200],
            [384, 280],
            [0, 280]

        ], "#899573");

        g.gradient(
            0, 215, SIZE, 169,
            "#A5AE87",
            "#788064"
        );

        const rng = PixelEngine.seededRandom(52);

        for (let i = 0; i < 180; i++) {

            const x = rng() * SIZE;
            const y = 220 + rng() * 164;

            g.rect(
                x, y, 2, 1,
                "#929B78"
            );

        }

    }

    /* ======================================
       FLORES PIXEL ART
    ====================================== */

    function flower(g, x, y, color, size = 1) {

        g.line(
            x, y,
            x, y - 7 * size,
            "#657252",
            size
        );

        g.ellipse(
            x - 3 * size,
            y - 3 * size,
            3 * size,
            size,
            "#899573"
        );

        g.ellipse(
            x + 3 * size,
            y - 5 * size,
            3 * size,
            size,
            "#788064"
        );

        g.circle(
            x - 2 * size,
            y - 9 * size,
            2 * size,
            color
        );

        g.circle(
            x + 2 * size,
            y - 9 * size,
            2 * size,
            color
        );

        g.circle(
            x,
            y - 11 * size,
            2 * size,
            color
        );

        g.circle(
            x,
            y - 7 * size,
            2 * size,
            color
        );

        g.circle(
            x,
            y - 9 * size,
            size,
            C.gold
        );

    }

    function flowers(g, x, y, width, seed) {

        const rng = PixelEngine.seededRandom(seed);

        const colors = [

            "#DFB4BB",
            "#F1D5D8",
            "#FFF4E5",
            "#C18D9A",
            "#B9A4C2",
            "#E4CEA0"

        ];

        for (let i = 0; i < 24; i++) {

            flower(

                g,

                x + rng() * width,

                y + rng() * 22,

                colors[
                    Math.floor(rng() * colors.length)
                ],

                rng() > .8 ? 2 : 1

            );

        }

    }

    /* ======================================
       CEREZOS
    ====================================== */

    function cherryTree(g, x, y, scale, seed) {

        const rng = PixelEngine.seededRandom(seed);

        g.ctx.save();

        g.ctx.translate(x, y);
        g.ctx.scale(scale, scale);

        g.ellipse(
            5, 3, 35, 9,
            "#657252"
        );

        g.polygon([

            [-6, 0],
            [-4, -35],
            [-2, -65],
            [5, -65],
            [6, -30],
            [8, 0]

        ], "#49302B");

        g.line(
            -2, -2,
            0, -60,
            "#88634F", 4
        );

        g.line(
            0, -35,
            -25, -60,
            "#69483C", 5
        );

        g.line(
            3, -40,
            27, -70,
            "#69483C", 5
        );

        const clusters = [

            [-25, -65, 23],
            [22, -69, 24],
            [-10, -90, 26],
            [15, -94, 23],
            [0, -67, 29],
            [-32, -48, 15],
            [32, -50, 17]

        ];

        clusters.forEach(([cx, cy, r]) => {

            g.circle(
                cx, cy + 3, r,
                "#A96C80"
            );

        });

        clusters.forEach(([cx, cy, r]) => {

            g.circle(
                cx - 1, cy - 1, r - 2,
                "#C18D9A"
            );

            g.circle(
                cx - 4, cy - 5, r - 6,
                "#DFB4BB"
            );

            g.circle(
                cx - 6, cy - 8, r - 12,
                "#E8C5CC"
            );

        });

        clusters.forEach(([cx, cy, r]) => {

            for (let i = 0; i < 35; i++) {

                const angle = rng() * Math.PI * 2;

                const distance =
                    Math.sqrt(rng()) * (r - 4);

                const px =
                    cx + Math.cos(angle) * distance;

                const py =
                    cy + Math.sin(angle) * distance;

                g.rect(
                    px, py, 2, 2,
                    rng() > .5
                        ? "#F1D5D8"
                        : "#C18D9A"
                );

                if (rng() > .65) {

                    g.pixel(
                        px - 1, py - 1,
                        "#FFF4E5"
                    );

                }

            }

        });

        g.ctx.restore();

    }

    /* ======================================
       VENTANAS VINTAGE
    ====================================== */

    function window(g, x, y, w, h) {

        g.rect(
            x - 3, y - 3,
            w + 6, h + 6,
            C.chocolate
        );

        g.rect(
            x, y, w, h,
            "#E4CEA0"
        );

        g.rect(
            x + 2, y + 2,
            w - 4, h - 4,
            "#F8E5B8"
        );

        g.polygon([

            [x + 2, y + 2],
            [x + 10, y + 2],
            [x + 5, y + h - 2],
            [x + 2, y + h - 2]

        ], C.rose);

        g.polygon([

            [x + w - 10, y + 2],
            [x + w - 2, y + 2],
            [x + w - 2, y + h - 2],
            [x + w - 5, y + h - 2]

        ], C.rose);

        g.rect(
            x + w / 2 - 1,
            y, 3, h,
            C.chocolate
        );

        g.rect(
            x, y + h / 2,
            w, 3,
            C.chocolate
        );

        g.rect(
            x - 5, y + h,
            w + 10, 5,
            "#B18B70"
        );

    }

    /* ======================================
       CASITA EL ROSAL
    ====================================== */

    function cottage(g, x, y) {

        g.ellipse(
            x + 76, y + 125,
            95, 15,
            "#657252"
        );

        g.bricks(
            x, y + 30,
            150, 95,
            "#E5D3B9",
            12, 7, 8
        );

        /* Chimenea */

        g.bricks(
            x + 113, y - 24,
            18, 55,
            "#9C6D59",
            8, 6, 4
        );

        g.rect(
            x + 109, y - 27,
            26, 6,
            "#49302B"
        );

        /* Tejado */

        g.ctx.save();

        g.ctx.beginPath();

        g.ctx.moveTo(x - 14, y + 34);
        g.ctx.lineTo(x + 75, y - 35);
        g.ctx.lineTo(x + 164, y + 34);

        g.ctx.closePath();
        g.ctx.clip();

        g.roofTiles(
            x - 15, y - 35,
            180, 70,
            "#A96C80", 12
        );

        g.ctx.restore();

        g.line(
            x - 14, y + 34,
            x + 75, y - 35,
            C.burgundy, 4
        );

        g.line(
            x + 75, y - 35,
            x + 164, y + 34,
            C.burgundy, 4
        );

        g.rect(
            x - 14, y + 33,
            178, 5,
            "#69483C"
        );

        /* Ventana circular */

        g.circle(
            x + 75, y + 6,
            13, C.chocolate
        );

        g.circle(
            x + 75, y + 6,
            10, "#F5D99C"
        );

        g.rect(
            x + 73, y - 4,
            3, 20, C.chocolate
        );

        g.rect(
            x + 65, y + 5,
            20, 3, C.chocolate
        );

        /* Ventanas */

        window(g, x + 13, y + 53, 32, 40);
        window(g, x + 105, y + 53, 32, 40);

        /* Puerta */

        g.roundedRect(
            x + 54, y + 58,
            42, 68, 12,
            C.chocolate
        );

        g.roundedRect(
            x + 58, y + 62,
            34, 64, 9,
            C.burgundy
        );

        g.roundedRect(
            x + 63, y + 68,
            24, 24, 6,
            "#E4CEA0"
        );

        g.rect(
            x + 74, y + 69,
            2, 22,
            C.chocolate
        );

        g.rect(
            x + 63, y + 100,
            24, 18,
            "#81445A"
        );

        g.circle(
            x + 84, y + 96,
            2, C.gold
        );

        /* Escalones */

        g.rect(
            x + 48, y + 125,
            54, 5,
            "#D3C6AF"
        );

        g.rect(
            x + 43, y + 130,
            64, 5,
            "#B5A88F"
        );

        flowers(g, x + 3, y + 117, 38, 22);
        flowers(g, x + 109, y + 117, 38, 45);

    }

    /* ======================================
       ESTANQUE
    ====================================== */

    function pond(g, x, y, rx, ry) {

        g.ellipse(
            x, y,
            rx + 5, ry + 5,
            "#657252"
        );

        g.ellipse(
            x, y,
            rx + 2, ry + 2,
            "#B5A88F"
        );

        g.ellipse(
            x, y,
            rx, ry,
            "#63898D"
        );

        g.ellipse(
            x - 2, y - 3,
            rx - 4, ry - 4,
            "#8FB0AC"
        );

        g.ellipse(
            x - 6, y - 5,
            rx - 12, ry - 9,
            "#A8C3BA"
        );

        const rng = PixelEngine.seededRandom(42);

        for (let i = 0; i < 25; i++) {

            const angle = rng() * Math.PI * 2;
            const distance = rng() * .75;

            g.rect(

                x + Math.cos(angle) * rx * distance,

                y + Math.sin(angle) * ry * distance,

                5 + rng() * 10,

                1,

                "#D0DDD0"

            );

        }

        for (let i = 0; i < 5; i++) {

            const px = x - 40 + i * 19;
            const py = y + Math.sin(i * 3) * 12;

            g.ellipse(
                px, py, 8, 4,
                "#657252"
            );

            g.ellipse(
                px - 1, py - 1, 6, 3,
                "#899573"
            );

            if (i % 2 === 0) {

                g.circle(
                    px, py - 3,
                    4, "#DFB4BB"
                );

                g.circle(
                    px, py - 5,
                    2, "#FFF4E5"
                );

            }

        }

    }

    /* ======================================
       CONEJITOS PARA LOS CUADROS
    ====================================== */

    function bunny(g, x, y, bow, direction = 1) {

        g.ctx.save();

        g.ctx.translate(x, y);
        g.ctx.scale(direction, 1);

        g.ellipse(
            0, 4, 24, 7,
            "#657252"
        );

        /* Colita */

        g.circle(
            -22, -13, 8,
            "#D9C5AB"
        );

        g.circle(
            -23, -15, 6,
            C.ivory
        );

        /* Cuerpo */

        g.outlinedEllipse(
            -3, -17,
            25, 23,
            C.cream,
            "#B9A48F", 2
        );

        g.ellipse(
            -6, -22,
            20, 17,
            C.ivory
        );

        /* Orejas */

        g.roundedRect(
            -2, -75,
            15, 38, 7,
            "#B9A48F"
        );

        g.roundedRect(
            0, -73,
            11, 34, 5,
            C.ivory
        );

        g.roundedRect(
            3, -69,
            5, 23, 2,
            C.pink
        );

        g.roundedRect(
            15, -78,
            15, 40, 7,
            "#B9A48F"
        );

        g.roundedRect(
            17, -76,
            11, 36, 5,
            C.ivory
        );

        g.roundedRect(
            20, -72,
            5, 25, 2,
            C.pink
        );

        /* Cabecita */

        g.outlinedEllipse(
            12, -35,
            24, 22,
            C.ivory,
            "#B9A48F", 2
        );

        g.ellipse(
            10, -39,
            18, 14,
            "#FFF9ED"
        );

        /* Patitas */

        g.ellipse(
            -12, 0, 10, 5,
            C.cream
        );

        g.ellipse(
            14, 0, 10, 5,
            C.ivory
        );

        /* Carita */

        g.roundedRect(
            5, -38,
            4, 6, 2,
            C.chocolate
        );

        g.roundedRect(
            23, -38,
            4, 6, 2,
            C.chocolate
        );

        g.ellipse(
            1, -29, 5, 2,
            C.pink
        );

        g.ellipse(
            28, -29, 4, 2,
            C.pink
        );

        g.rect(
            15, -31,
            3, 2,
            "#B77C8D"
        );

        g.pixel(
            16, -28,
            C.chocolate
        );

        /* Moñito */

        g.polygon([

            [-3, -54],
            [-14, -60],
            [-14, -47],
            [-3, -51]

        ], bow);

        g.polygon([

            [-1, -54],
            [10, -60],
            [10, -47],
            [-1, -51]

        ], bow);

        g.circle(
            -2, -53, 4,
            PixelEngine.shade(bow, -.15)
        );

        g.ctx.restore();

    }

    /* ======================================
       ARCO FLORAL
    ====================================== */

    function gardenArch(g, x, y) {

        g.rect(
            x - 60, y - 90,
            7, 90,
            "#88634F"
        );

        g.rect(
            x + 53, y - 90,
            7, 90,
            "#88634F"
        );

        for (let i = 0; i <= 180; i += 3) {

            const angle = i * Math.PI / 180;

            const px = x + Math.cos(angle) * 56;

            const py = y - 90 -
                Math.sin(angle) * 50;

            g.circle(
                px, py, 4,
                "#69483C"
            );

        }

        for (let i = 0; i < 45; i++) {

            const angle = i * Math.PI / 44;

            const px = x + Math.cos(angle) * 58;

            const py = y - 90 -
                Math.sin(angle) * 52;

            g.ellipse(
                px, py,
                7, 5,
                i % 2 === 0
                    ? "#657252"
                    : "#899573"
            );

            if (i % 3 === 0) {

                g.flower(
                    px, py,
                    C.pink,
                    C.gold, 2
                );

            }

        }

        for (let i = 0; i < 13; i++) {

            const py = y - i * 7;

            [-57, 57].forEach(offset => {

                g.ellipse(
                    x + offset,
                    py, 6, 4,
                    "#788064"
                );

                if (i % 2 === 0) {

                    g.flower(
                        x + offset,
                        py,
                        C.rose,
                        C.gold, 2
                    );

                }

            });

        }

    }

    /* ======================================
       PÉTALOS
    ====================================== */

    function petals(g, seed) {

        const rng = PixelEngine.seededRandom(seed);

        for (let i = 0; i < 35; i++) {

            const x = rng() * SIZE;
            const y = rng() * SIZE;

            g.rect(
                x, y,
                3, 2,
                "#F1D5D8"
            );

            g.pixel(
                x + 2, y + 2,
                "#C18D9A"
            );

        }

    }

    /* ======================================
       CUADRO 1 — EL ROSAL COTTAGE
    ====================================== */

    function rosewoodCottage(g) {

        sky(g);
        landscape(g);

        cherryTree(g, 55, 240, 1.2, 21);
        cherryTree(g, 329, 245, 1.15, 73);

        cottage(g, 117, 136);

        /* Sendero */

        g.polygon([

            [177, 271],
            [207, 271],
            [231, 320],
            [273, 384],
            [111, 384],
            [158, 320]

        ], "#B5A88F");

        const rng = PixelEngine.seededRandom(61);

        for (let i = 0; i < 95; i++) {

            const y = 275 + rng() * 109;

            const width = 15 +
                (y - 275) * .55;

            const x = 192 +
                (rng() * 2 - 1) * width;

            g.roundedRect(
                x - 4, y,
                8, 4, 1,
                "#D3C6AF"
            );

        }

        flowers(g, 10, 290, 125, 52);
        flowers(g, 245, 290, 125, 84);
        flowers(g, 5, 350, 100, 75);
        flowers(g, 280, 350, 90, 15);

        petals(g, 41);

    }

    /* ======================================
       CUADRO 2 — THE JARDÍN SECRETO
    ====================================== */

    function secretGarden(g) {

        sky(g);
        landscape(g);

        cherryTree(g, 40, 220, 1.3, 83);
        cherryTree(g, 345, 235, 1.3, 41);

        pond(g, 192, 275, 92, 35);

        gardenArch(g, 192, 230);

        flowers(g, 10, 250, 85, 21);
        flowers(g, 290, 250, 85, 22);

        flowers(g, 20, 315, 125, 23);
        flowers(g, 240, 315, 125, 24);

        flowers(g, 5, 360, 160, 25);
        flowers(g, 220, 360, 155, 26);

        /* Corazón ornamental */

        g.heart(
            192, 119,
            2, C.burgundy
        );

        petals(g, 74);

    }

    /* ======================================
       CUADRO 3 — TOGETHER FOREVER
    ====================================== */

    function togetherForever(g) {

        sky(g, true);
        landscape(g);

        cherryTree(g, 45, 235, 1.4, 71);
        cherryTree(g, 340, 240, 1.3, 19);

        pond(g, 192, 252, 110, 40);

        flowers(g, 10, 290, 95, 81);
        flowers(g, 285, 290, 90, 82);

        /* Los dos conejitos */

        bunny(
            g, 151, 336,
            C.rose, 1
        );

        bunny(
            g, 233, 336,
            C.burgundy, -1
        );

        g.heart(
            192, 238,
            3, C.burgundy
        );

        g.heart(
            174, 215,
            1, C.rose
        );

        g.heart(
            211, 219,
            1, C.pink
        );

        flowers(g, 5, 365, 115, 83);
        flowers(g, 270, 365, 105, 84);

        petals(g, 92);

    }

    /* ======================================
       COLECCIÓN DE CUADROS
    ====================================== */

    const collection = [
 ...["Capilla de rosas","Luna sobre el lago","Castillo de primavera","Jardín de estrellas"].map((title,i)=>({id:"new-"+i,title,description:"Una nueva escena encantada",draw:g=>{g.rect(0,0,384,384,["#e8c9ce","#8588aa","#c9dfcc","#525477"][i]);g.circle(290,75,42,"#fff4e5");g.ellipse(192,330,210,100,"#788064");if(i%2===0){VillageV5.build(g,127,270,"church");}else{g.ellipse(192,265,150,65,"#a8c9cc");for(let j=0;j<12;j++)g.line(65+j*19,250+j%3*12,80+j*19,250+j%3*12,"#fff4e5",2);}for(let j=0;j<35;j++)g.flower(12+(j*47)%360,290+(j*19)%90,["#c18d9a","#fff4e5","#b49a68"][j%3],"#591d35",4);}})),

        {
            id: "rosewood",
            title: "Casita del Rosal",
            description:
                "Una casita bajo los cerezos en flor.",
            draw: rosewoodCottage
        },

        {
            id: "secret-garden",
            title: "El Jardín Secreto",
            description:
                "Un lugar mágico donde florece el amor.",
            draw: secretGarden
        },

        {
            id: "together-forever",
            title: "Juntos para siempre",
            description:
                "Dos corazones que comparten un mundo hermoso.",
            draw: togetherForever
        }

    ];

    /* ======================================
       GENERAR ILUSTRACIÓN
    ====================================== */

    function create(id) {

        const artwork = collection.find(
            item => item.id === id
        );

        if (!artwork) return null;

        const g = PixelEngine.create(
            SIZE, SIZE
        );

        g.clear(C.cream);

        artwork.draw(g);

        return g.canvas;

    }

    /* ======================================
       OBTENER INFORMACIÓN
    ====================================== */

    function getCollection() {

        return collection.map(artwork => ({

            id: artwork.id,
            title: artwork.title,
            description: artwork.description

        }));

    }

    function getArtwork(id) {

        return getCollection().find(
            artwork => artwork.id === id
        ) || null;

    }

    /* ======================================
       FUNCIONES PÚBLICAS
    ====================================== */

    return {

        SIZE,
        create,
        getCollection,
        getArtwork

    };

})();