/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   THE GALERÍA REAL
   GALLERY INTERIOR 1.0
========================================== */

const RoyalGallery = (() => {

    let container = null;
    let selectedArtwork = "rosewood";
    let difficulty = "easy";
    let onExit = null;
    let stopAnimations = [];
    let galleryBunnies = [];
    let completionHandler = null;
    let celebrationTimer = null;

    const C = {

        burgundy: "#591D35",
        dark: "#361421",
        rose: "#C18D9A",
        pink: "#DFB4BB",
        cream: "#F1E3CE",
        ivory: "#FFF4E5",
        gold: "#B49A68",
        lightGold: "#E4CEA0",
        wood: "#88634F",
        chocolate: "#49302B",
        olive: "#788064"

    };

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

    function button(text, className, action) {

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
       MARCO DORADO PIXEL ART
    ====================================== */

    function goldenFrame(g, x, y, w, h) {

        g.rect(
            x + 3, y + 4,
            w, h,
            "#9C6D79"
        );

        g.rect(
            x, y,
            w, h,
            "#69483C"
        );

        g.rect(
            x + 2, y + 2,
            w - 4, h - 4,
            C.gold
        );

        g.rect(
            x + 4, y + 4,
            w - 8, h - 8,
            C.lightGold
        );

        g.rect(
            x + 6, y + 6,
            w - 12, h - 12,
            C.chocolate
        );

        g.rect(
            x + 8, y + 8,
            w - 16, h - 16,
            C.cream
        );

        const corners = [

            [x + 3, y + 3],
            [x + w - 4, y + 3],
            [x + 3, y + h - 4],
            [x + w - 4, y + h - 4]

        ];

        corners.forEach(([cx, cy]) => {

            g.circle(
                cx, cy,
                4, C.gold
            );

            g.circle(
                cx - 1, cy - 1,
                2, C.lightGold
            );

            g.pixel(
                cx, cy,
                C.chocolate
            );

        });

    }

    /* ======================================
       CUADROS COLGADOS
    ====================================== */

    function hangingPainting(g, x, y, size, id) {

        goldenFrame(
            g,
            x, y,
            size + 16,
            size + 16
        );

        const painting =
            GalleryIllustrations.create(id);

        if (!painting) return;

        g.ctx.imageSmoothingEnabled = false;

        g.ctx.drawImage(

            painting,

            x + 8,
            y + 8,

            size,
            size

        );

        g.rect(
            x + size / 2 - 3,
            y + size + 20,
            22, 6,
            C.gold
        );

        g.rect(
            x + size / 2 - 1,
            y + size + 21,
            18, 1,
            C.lightGold
        );

    }

    /* ======================================
       PAREDES VINTAGE
    ====================================== */

    function drawWalls(g) {

        g.rect(
            0, 0,
            640, 190,
            "#D7AAB4"
        );

        /* Papel tapiz */

        for (let x = 0; x < 640; x += 24) {

            g.rect(
                x, 0,
                10, 185,
                "#DDB5BE"
            );

            g.rect(
                x + 10, 0,
                1, 185,
                "#C79AA6"
            );

        }

        /* Pequeños motivos ornamentales */

        for (let y = 25; y < 165; y += 32) {

            for (let x = 12; x < 640; x += 48) {

                g.polygon([

                    [x, y - 3],
                    [x + 2, y],
                    [x, y + 3],
                    [x - 2, y]

                ], "#C79AA6");

            }

        }

        /* Moldura superior */

        g.rect(
            0, 0,
            640, 7,
            C.chocolate
        );

        g.rect(
            0, 7,
            640, 5,
            C.gold
        );

        g.rect(
            0, 8,
            640, 1,
            C.lightGold
        );

        /* Revestimiento inferior */

        g.rect(
            0, 151,
            640, 39,
            "#E6D2B8"
        );

        for (let x = 0; x < 640; x += 64) {

            g.rect(
                x + 4, 157,
                56, 27,
                "#B49A82"
            );

            g.rect(
                x + 6, 159,
                52, 23,
                "#F1E3CE"
            );

            g.rect(
                x + 9, 162,
                46, 17,
                "#E6D2B8"
            );

        }

        g.rect(
            0, 148,
            640, 5,
            C.gold
        );

        g.rect(
            0, 148,
            640, 1,
            C.lightGold
        );

        g.rect(
            0, 185,
            640, 5,
            C.chocolate
        );

    }

    /* ======================================
       SUELO DE MADERA
    ====================================== */

    function drawFloor(g) {

        g.rect(
            0, 190,
            640, 130,
            "#69483C"
        );

        const rng =
            PixelEngine.seededRandom(82);

        for (let y = 190; y < 320; y += 12) {

            const offset =
                y % 24 === 0 ? -30 : 0;

            for (
                let x = offset;
                x < 640;
                x += 60
            ) {

                const color =

                    PixelEngine.shade(

                        "#A77C60",

                        rng() * .15 - .08

                    );

                g.rect(
                    x, y,
                    59, 11,
                    color
                );

                g.rect(
                    x, y,
                    59, 1,
                    "#C19A7A"
                );

                for (let i = 0; i < 4; i++) {

                    g.rect(

                        x + rng() * 40,

                        y + 2 + rng() * 7,

                        5 + rng() * 10,

                        1,

                        "#957054"

                    );

                }

            }

        }

    }

    /* ======================================
       ALFOMBRA BORGOÑA
    ====================================== */

    function drawCarpet(g) {

        g.ellipse(
            320, 263,
            185, 46,
            "#69483C"
        );

        g.ellipse(
            320, 259,
            182, 44,
            "#361421"
        );

        g.ellipse(
            320, 259,
            178, 40,
            C.gold
        );

        g.ellipse(
            320, 259,
            174, 37,
            C.burgundy
        );

        g.ellipse(
            320, 259,
            163, 31,
            "#81445A"
        );

        g.ellipse(
            320, 259,
            158, 28,
            C.burgundy
        );

        for (let i = 0; i < 24; i++) {

            const angle =
                i * Math.PI * 2 / 24;

            const x =
                320 + Math.cos(angle) * 166;

            const y =
                259 + Math.sin(angle) * 34;

            g.polygon([

                [x, y - 3],
                [x + 3, y],
                [x, y + 3],
                [x - 3, y]

            ], C.lightGold);

        }

        g.heart(
            320, 259,
            3, C.rose
        );

    }

    /* ======================================
       CORTINAS
    ====================================== */

    function curtain(g, x, y, mirrored) {

        g.ctx.save();

        g.ctx.translate(x, y);

        if (mirrored) {
            g.ctx.scale(-1, 1);
        }

        g.rect(
            -3, 0,
            66, 4,
            C.gold
        );

        g.circle(
            -4, 2,
            4, C.lightGold
        );

        g.circle(
            64, 2,
            4, C.lightGold
        );

        g.polygon([

            [0, 5],
            [60, 5],
            [38, 78],
            [48, 139],
            [0, 139]

        ], C.dark);

        g.polygon([

            [3, 5],
            [55, 5],
            [33, 78],
            [43, 135],
            [3, 135]

        ], C.burgundy);

        for (let i = 0; i < 6; i++) {

            g.line(

                6 + i * 8,
                7,

                6 + i * 4,
                76,

                "#81445A",

                2

            );

            g.line(

                6 + i * 4,
                79,

                6 + i * 6,
                132,

                "#81445A",

                2

            );

        }

        g.rect(
            3, 76,
            34, 4,
            C.gold
        );

        g.rect(
            4, 76,
            32, 1,
            C.lightGold
        );

        g.line(
            34, 79,
            39, 94,
            C.gold, 2
        );

        g.circle(
            39, 96,
            3, C.lightGold
        );

        g.ctx.restore();

    }

    /* ======================================
       LÁMPARAS DE PARED
    ====================================== */

    function wallLamp(g, x, y) {

        g.ellipse(
            x, y + 4,
            4, 11,
            C.gold
        );

        g.line(
            x, y + 9,
            x + 7, y + 3,
            C.chocolate, 2
        );

        g.line(
            x + 7, y + 3,
            x + 7, y - 8,
            C.gold, 2
        );

        g.polygon([

            [x, y - 19],
            [x + 14, y - 19],
            [x + 18, y - 7],
            [x - 4, y - 7]

        ], "#B49A68");

        g.polygon([

            [x + 2, y - 17],
            [x + 12, y - 17],
            [x + 15, y - 9],
            [x - 1, y - 9]

        ], "#F5D99C");

        g.glow(
            x + 7,
            y - 12,
            24,
            "#F5D99C",
            .13
        );

    }

    /* ======================================
       PEDESTALES Y JARRONES
    ====================================== */

    function pedestal(g, x, y) {

        g.ellipse(
            x + 4, y + 2,
            23, 7,
            "#69483C"
        );

        g.rect(
            x - 17, y - 5,
            34, 6,
            "#B49A82"
        );

        g.rect(
            x - 12, y - 42,
            24, 37,
            "#D9C5AB"
        );

        g.rect(
            x - 9, y - 39,
            18, 30,
            C.cream
        );

        g.rect(
            x - 18, y - 47,
            36, 6,
            C.gold
        );

        g.rect(
            x - 16, y - 47,
            32, 2,
            C.lightGold
        );

        /* Jarrón de porcelana */

        g.ellipse(
            x, y - 59,
            12, 12,
            "#B49A82"
        );

        g.ellipse(
            x - 1, y - 60,
            10, 10,
            C.ivory
        );

        g.rect(
            x - 5, y - 77,
            10, 10,
            C.cream
        );

        g.ellipse(
            x, y - 77,
            7, 3,
            C.gold
        );

        /* Flores */

        for (let i = 0; i < 5; i++) {

            const fx = x - 12 + i * 6;

            const fy =
                y - 88 - (i % 2) * 6;

            g.line(
                x, y - 76,
                fx, fy,
                C.olive
            );

            g.flower(

                fx, fy,

                i % 2 === 0
                    ? C.rose
                    : C.pink,

                C.gold,

                2

            );

        }

        g.heart(
            x, y - 59,
            1, C.rose
        );

    }

    /* ======================================
       DIBUJAR INTERIOR COMPLETO
    ====================================== */

    function createInterior() {

        const g = PixelEngine.create(
            640, 320,
            { resolution: 2 }
        );

        drawWalls(g);
        drawFloor(g);
        drawCarpet(g);

        hangingPainting(
            g, 86, 36,
            92, "rosewood"
        );

        hangingPainting(
            g, 258, 22,
            108, "together-forever"
        );

        hangingPainting(
            g, 446, 36,
            92, "secret-garden"
        );

        wallLamp(g, 218, 86);
        wallLamp(g, 402, 86);

        curtain(g, 0, 15, false);
        curtain(g, 640, 15, true);

        pedestal(g, 70, 245);
        pedestal(g, 570, 245);

        /* Pequeños adornos del suelo */

        g.sparkle(
            110, 214,
            2, C.lightGold
        );

        g.sparkle(
            530, 214,
            2, C.lightGold
        );

        return g.canvas;

    }

    /* ======================================
       CONEJITOS DE LA GALERÍA
    ====================================== */

    function createGalleryBunny(key, original) {

        const wrapper = element(
            "div",
            `gallery-bunny gallery-bunny-${key}`
        );

        const bunny = BunnyCharacters.create({

            name: original.name,

            theme: key === "rosie"
                ? "rose"
                : "burgundy"

        });

        Object.entries(
            original.appearance
        ).forEach(([category, value]) => {

            BunnyCharacters.setAppearance(

                bunny,

                category,

                value

            );

        });

        bunny.direction =
            key === "rosie" ? 1 : -1;

        const portrait = element(
            "div",
            "gallery-bunny-portrait"
        );

        BunnyCharacters.mount(
            bunny,
            portrait
        );

        BunnyCharacters.render(bunny, 0);

        const name = element(

            "span",

            "gallery-bunny-name",

            bunny.name

        );

        wrapper.append(portrait, name);

        wrapper.addEventListener(
            "click",
            () => {

                BunnyExpressions.react(
                    bunny,
                    "love"
                );

            }
        );

        if (!window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

            stopAnimations.push(

                BunnyCharacters.animate(bunny)

            );

        }

        galleryBunnies.push(bunny);

        return wrapper;

    }

    /* ======================================
       ENCABEZADO DE LA GALERÍA
    ====================================== */

    function createHeader() {

        const header = element(
            "header",
            "gallery-header"
        );

        const back = button(

            "← Volver al pueblo",

            "gallery-back",

            () => close()

        );

        const ornament = element(
            "div",
            "gallery-ornament",
            "✦"
        );

        const chapter = element(
            "p",
            "gallery-chapter",
            "LA SALA DE JUEGOS ENCANTADA"
        );

        const title = element(
            "h1",
            "gallery-title",
            "La Galería Real"
        );

        const subtitle = element(
            "p",
            "gallery-subtitle",
            "Cada pieza nos acerca un poco más."
        );

        header.append(

            back,
            ornament,
            chapter,
            title,
            subtitle

        );

        return header;

    }

    /* ======================================
       ESCENARIO DE LA GALERÍA
    ====================================== */

    function createScene() {

        const scene = element(
            "div",
            "gallery-scene"
        );

        const canvas = createInterior();

        canvas.className =
            "gallery-interior-canvas";

        scene.appendChild(canvas);

        scene.appendChild(

            createGalleryBunny(

                "rosie",

                BunnyCharacters.roseBunny

            )

        );

        scene.appendChild(

            createGalleryBunny(

                "cherry",

                BunnyCharacters.burgundyBunny

            )

        );

        return scene;

    }

    /* ======================================
       SELECCIÓN DE CUADROS
    ====================================== */

    function createArtworkCollection() {

        const section = element(
            "section",
            "gallery-collection"
        );

        const title = element(

            "h2",

            "gallery-section-title",

            "Elige tu cuadro"

        );

        const grid = element(
            "div",
            "gallery-artworks"
        );

        const unlocked =
            RoyalPuzzle.getUnlockedArtworks();

        GalleryIllustrations.getCollection()
            .forEach(artwork => {

                const card = button(

                    "",

                    "gallery-artwork-card",

                    () => {

                        selectedArtwork =
                            artwork.id;

                        grid.querySelectorAll(
                            ".gallery-artwork-card"
                        ).forEach(item => {

                            const active =

                                item.dataset.artwork
                                === selectedArtwork;

                            item.classList.toggle(
                                "selected",
                                active
                            );

                            item.setAttribute(
                                "aria-pressed",
                                String(active)
                            );

                        });

                    }

                );

                card.dataset.artwork =
                    artwork.id;

                const active =
                    artwork.id === selectedArtwork;

                card.classList.toggle(
                    "selected",
                    active
                );

                card.setAttribute(
                    "aria-pressed",
                    String(active)
                );

                const frame = element(
                    "div",
                    "gallery-artwork-frame"
                );

                frame.appendChild(

                    GalleryIllustrations.create(
                        artwork.id
                    )

                );

                const name = element(

                    "strong",

                    "gallery-artwork-name",

                    artwork.title

                );

                const description = element(

                    "span",

                    "gallery-artwork-description",

                    artwork.description

                );

                const badge = element(

                    "span",

                    "gallery-artwork-badge",

                    unlocked.includes(artwork.id)

                        ? "♡ Collected"

                        : "✦ Available"

                );

                card.append(

                    frame,
                    name,
                    description,
                    badge

                );

                grid.appendChild(card);

            });

        section.append(title, grid);

        return section;

    }

    /* ======================================
       SELECCIONAR DIFICULTAD
    ====================================== */

    function createDifficultySelector() {

        const section = element(
            "section",
            "gallery-difficulty"
        );

        const title = element(

            "h2",

            "gallery-section-title",

            "Elige tu desafío"

        );

        const options = element(
            "div",
            "gallery-difficulty-options"
        );

        const difficulties = [
 {id:"expert",name:"Gran desafío",pieces:100,symbol:"♡ ♡ ♡ ♡"}, {id:"master",name:"Maestría",pieces:144,symbol:"♡ ♡ ♡ ♡ ♡"},

            {
                id: "easy",
                name: "Pequeño sueño",
                pieces: 16,
                symbol: "♡"
            },

            {
                id: "medium",
                name: "Dulce aventura",
                pieces: 36,
                symbol: "♡ ♡"
            },

            {
                id: "hard",
                name: "Obra maestra real",
                pieces: 64,
                symbol: "♡ ♡ ♡"
            }

        ];

        difficulties.forEach(item => {

            const card = button(

                "",

                "gallery-difficulty-card",

                () => {

                    difficulty = item.id;

                    options.querySelectorAll(
                        ".gallery-difficulty-card"
                    ).forEach(node => {

                        const active =

                            node.dataset.difficulty
                            === difficulty;

                        node.classList.toggle(
                            "selected",
                            active
                        );

                        node.setAttribute(
                            "aria-pressed",
                            String(active)
                        );

                    });

                }

            );

            card.dataset.difficulty =
                item.id;

            const active =
                difficulty === item.id;

            card.classList.toggle(
                "selected",
                active
            );

            card.setAttribute(
                "aria-pressed",
                String(active)
            );

            card.append(

                element(
                    "span",
                    "difficulty-hearts",
                    item.symbol
                ),

                element(
                    "strong",
                    "difficulty-name",
                    item.name
                ),

                element(
                    "span",
                    "difficulty-pieces",
                    `${item.pieces} piezas`
                )

            );

            options.appendChild(card);

        });

        section.append(title, options);

        return section;

    }

    /* ======================================
       MENÚ PRINCIPAL DE LA GALERÍA
    ====================================== */

    function showSelection() {

        RoyalPuzzle.destroy();

        const content =
            container.querySelector(
                ".gallery-content"
            );

        content.replaceChildren();

        content.append(

            createArtworkCollection(),

            createDifficultySelector(),

            button(

                "Comenzar nuestra obra ♡",

                "gallery-primary-button",

                showPuzzle

            )

        );

    }

    /* ======================================
       ESTADÍSTICAS
    ====================================== */

    function createStat(label, value) {

        const wrapper = element(
            "div",
            "gallery-stat"
        );

        const number = element(
            "strong",
            "gallery-stat-value",
            value
        );

        wrapper.append(

            element(
                "span",
                "gallery-stat-label",
                label
            ),

            number

        );

        return {

            wrapper,

            value: number

        };

    }

    /* ======================================
       INTERFAZ DEL ROMPECABEZAS
    ====================================== */

    function showPuzzle() {

        const content =
            container.querySelector(
                ".gallery-content"
            );

        content.replaceChildren();

        const artwork =
            GalleryIllustrations.getArtwork(
                selectedArtwork
            );

        const title = element(

            "h2",

            "gallery-section-title",

            artwork.title

        );

        const controls = element(
            "div",
            "gallery-game-controls"
        );

        controls.append(

            button(

                "← Elegir otro cuadro",

                "gallery-secondary-button",

                () => {

                    const state =
                        RoyalPuzzle.getState();

                    if (

                        state &&
                        !state.completed &&
                        state.placed > 0 &&

                        !window.confirm(
                            "¿Querés abandonar este rompecabezas?"
                        )

                    ) {

                        return;

                    }

                    showSelection();

                }

            ),

            button(

                "Reiniciar",

                "gallery-secondary-button",

                () => {

                    if (window.confirm(
                        "¿Querés comenzar nuevamente?"
                    )) {

                        RoyalPuzzle.restart();

                    }

                }

            ),

            button(

                "Ver cuadro",

                "gallery-secondary-button",

                () => RoyalPuzzle.togglePreview()

            )

        );

        /* Estadísticas */

        const stats = element(
            "div",
            "gallery-stats"
        );

        const time = createStat(
            "Tiempo", "00:00"
        );

        const pieces = createStat(
            "Piezas", "0 / 16"
        );

        const moves = createStat(
            "Movimientos", "0"
        );

        const percentage = createStat(
            "Progreso", "0%"
        );

        stats.append(

            time.wrapper,

            pieces.wrapper,

            moves.wrapper,

            percentage.wrapper

        );

        /* Barra de progreso */

        const progressTrack = element(
            "div",
            "gallery-progress-track"
        );

        const progressBar = element(
            "div",
            "gallery-progress-bar"
        );

        progressTrack.appendChild(
            progressBar
        );

        /* Vista previa */

        const preview = element(
            "div",
            "gallery-preview"
        );

        preview.hidden = true;

        /* Área de juego */

        const layout = element(
            "div",
            "gallery-puzzle-layout"
        );

        const boardSection = element(
            "section",
            "gallery-board-section"
        );

        const board = element(
            "div",
            "gallery-puzzle-board"
        );

        boardSection.append(

            element(

                "h3",

                "gallery-small-title",

                "Nuestra obra maestra"

            ),

            board

        );

        const traySection = element(
            "section",
            "gallery-tray-section"
        );

        const tray = element(
            "div",
            "gallery-puzzle-tray"
        );

        traySection.append(

            element(

                "h3",

                "gallery-small-title",

                "Pequeñas piezas de magia"

            ),

            element(

                "p",

                "gallery-instructions",

                "Arrastrá una pieza al tablero o seleccionála y tocá su posición."

            ),

            tray

        );

        layout.append(
            boardSection,
            traySection
        );

        content.append(

            title,

            controls,

            stats,

            progressTrack,

            preview,

            layout

        );

        /* Conectar el motor del juego */

        RoyalPuzzle.start({

            artworkId: selectedArtwork,

            difficulty,

            board,

            tray,

            preview,

            progress: pieces.value,

            progressBar,

            percentage: percentage.value,

            timer: time.value,

            moves: moves.value

        });

    }

    /* ======================================
       CELEBRACIÓN
    ====================================== */

    function celebrate(result) {

        if (!container) return;

        galleryBunnies.forEach(bunny => {

            BunnyExpressions.celebrate(
                bunny
            );

        });

        const previous =
            container.querySelector(
                ".gallery-celebration"
            );

        if (previous) {
            previous.remove();
        }

        clearTimeout(celebrationTimer);

        const overlay = element(
            "div",
            "gallery-celebration"
        );

        const panel = element(
            "div",
            "gallery-celebration-panel"
        );

        const artwork =
            GalleryIllustrations.getArtwork(
                result.artworkId
            );

        const frame = element(
            "div",
            "gallery-victory-artwork"
        );

        frame.appendChild(

            GalleryIllustrations.create(
                result.artworkId
            )

        );

        const hearts = element(
            "div",
            "gallery-floating-hearts"
        );

        for (let i = 0; i < 24; i++) {

            const heart = element(

                "span",

                "gallery-floating-heart",

                i % 3 === 0 ? "✦" : "♡"

            );

            heart.style.left =
                `${Math.random() * 100}%`;

            heart.style.animationDelay =
                `${Math.random() * 3}s`;

            heart.style.fontSize =
                `${12 + Math.random() * 22}px`;

            hearts.appendChild(heart);

        }

        panel.append(

            element(
                "div",
                "gallery-victory-symbol",
                "♡"
            ),

            element(
                "h2",
                "gallery-victory-title",
                "¡Nuestra obra está completa!"
            ),

            element(
                "p",
                "gallery-victory-message",
                "Cada pieza fue un pequeño momento juntos."
            ),

            frame,

            element(
                "h3",
                "gallery-victory-artwork-name",
                artwork.title
            ),

            element(

                "p",

                "gallery-victory-result",

                `${result.pieces} piezas · ${result.time}`

            ),

            element(

                "p",

                "gallery-victory-unlock",

                result.newArtwork

                    ? "✦ ¡Nuevo cuadro desbloqueado!"

                    : "♡ Una nueva obra completada"

            ),

            button(

                "Seguir jugando",

                "gallery-primary-button",

                () => {

                    overlay.remove();

                    showSelection();

                }

            ),

            button(

                "Contemplar nuestro cuadro",

                "gallery-secondary-button",

                () => overlay.remove()

            )

        );

        overlay.append(hearts, panel);

        container.appendChild(overlay);

        celebrationTimer = setTimeout(() => {

            hearts.remove();

        }, 9000);

    }

    /* ======================================
       ABRIR GALERÍA
    ====================================== */

    function open(target, options = {}) {

        if (container) {
            close(false);
        }

        const host =

            typeof target === "string"

                ? document.getElementById(target)

                : target;

        if (!host) {

            throw new Error(
                "No se encontró el contenedor de la galería."
            );

        }

        onExit =
            typeof options.onExit === "function"

                ? options.onExit

                : null;

        container = element(
            "div",
            "royal-gallery"
        );

        container.append(

            createHeader(),

            createScene(),

            element(
                "main",
                "gallery-content"
            ),

            element(

                "footer",

                "gallery-footer",

                "✦ Two hearts, one magical world ✦"

            )

        );

        host.appendChild(container);

        completionHandler = event => {

            celebrate(event.detail);

        };

        document.addEventListener(

            "puzzle:completed",

            completionHandler

        );

        showSelection();

        return container;

    }

    /* ======================================
       CERRAR GALERÍA
    ====================================== */

    function close(notify = true) {

        RoyalPuzzle.destroy();

        clearTimeout(celebrationTimer);

        stopAnimations.forEach(stop => {

            if (typeof stop === "function") {

                stop();

            }

        });

        stopAnimations = [];
        galleryBunnies = [];

        if (completionHandler) {

            document.removeEventListener(

                "puzzle:completed",

                completionHandler

            );

        }

        completionHandler = null;

        if (container) {

            container.remove();

            container = null;

        }

        const callback = onExit;

        onExit = null;

        if (notify && callback) {

            callback();

        }

    }

    /* ======================================
       FUNCIONES PÚBLICAS
    ====================================== */

    return {

        open,

        close,

        createInterior

    };

})();