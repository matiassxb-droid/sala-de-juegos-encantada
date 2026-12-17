/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   THE PASTELERÍA
   INTERIOR & GAME CONTROLLER
========================================== */

const VintageBakery = (() => {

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
        glass: "#e8e5db",
        white: "#fffaf0"
    };

    let container = null;
    let exitCallback = null;
    let elements = {};
    let bunnies = {};
    let tokenElements = new Map();
    let listeners = [];
    let animationStops = [];
    let clock = null;
    let diceValue = 1, onlineMode = false, lastOnlineRoll = -1, diceAnimation = null;
    const gameState = () => onlineMode ? Online.ludoState() : SweetRoyalLudo.getState();
    const rollAction = () => onlineMode ? Online.rollLudo() : SweetRoyalLudo.rollDice();
    const move = id => onlineMode ? Online.moveLudo(id) : SweetRoyalLudo.moveToken(id);


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ======================================
       UTILIDADES HTML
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

    function button(className, text, callback) {

        const node = element(
            "button",
            className,
            text
        );

        node.type = "button";

        node.addEventListener("click", callback);

        return node;

    }

    /* ======================================
       UTILIDADES GRÁFICAS
    ====================================== */

    function rect(g, x, y, w, h, color) {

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
       PAPEL TAPIZ
    ====================================== */

    function drawWalls(g) {

        rect(g, 0, 0, 640, 225, C.rose);

        for (let x = 0; x < 640; x += 24) {

            rect(g, x, 0, 10, 225, C.pink);

            rect(g, x + 10, 0, 2, 225, "#b47f90");

        }

        /* PEQUEÑOS ROMBOS DECORATIVOS */

        for (let y = 20; y < 190; y += 30) {

            for (let x = 18; x < 640; x += 24) {

                g.polygon([
                    [x, y - 4],
                    [x + 3, y],
                    [x, y + 4],
                    [x - 3, y]
                ], C.cream);

            }

        }

        /* MOLDURA SUPERIOR */

        rect(g, 0, 0, 640, 9, C.chocolate);
        rect(g, 0, 9, 640, 5, C.gold);
        rect(g, 0, 14, 640, 2, C.lightGold);

        /* REVESTIMIENTO INFERIOR */

        rect(g, 0, 183, 640, 42, C.cream);
        rect(g, 0, 181, 640, 5, C.gold);
        rect(g, 0, 186, 640, 2, C.lightGold);

        for (let x = 5; x < 640; x += 58) {

            rect(g, x, 192, 50, 25, C.beige);
            rect(g, x + 3, 195, 44, 19, C.ivory);

        }

        rect(g, 0, 220, 640, 6, C.chocolate);

    }

    /* ======================================
       SUELO DE MADERA
    ====================================== */

    function drawFloor(g) {

        rect(g, 0, 226, 640, 114, C.wood);

        const random = PixelEngine.seededRandom(1892);

        const colors = [
            "#88634f",
            "#9c735b",
            "#a67d62",
            "#795440",
            "#91674e"
        ];

        for (let y = 226; y < 340; y += 15) {

            const offset = y % 30 === 0 ? -35 : 0;

            for (let x = offset; x < 640; x += 70) {

                const color = colors[
                    Math.floor(random() * colors.length)
                ];

                rect(g, x, y, 69, 14, color);

                rect(g, x, y, 69, 1, "#bd9475");

                for (let i = 0; i < 3; i++) {

                    const px = x + 5 + random() * 48;
                    const py = y + 3 + random() * 8;

                    rect(
                        g,
                        px,
                        py,
                        5 + random() * 12,
                        1,
                        "#69483c55"
                    );

                }

            }

        }

    }

    /* ======================================
       ALFOMBRA VINTAGE
    ====================================== */

    function drawCarpet(g) {

        ellipse(g, 320, 296, 146, 35, C.chocolate);
        ellipse(g, 320, 293, 144, 33, C.gold);
        ellipse(g, 320, 293, 139, 29, C.burgundy);
        ellipse(g, 320, 293, 128, 24, C.wine);
        ellipse(g, 320, 293, 118, 19, C.burgundy);

        for (let x = 211; x <= 429; x += 22) {

            ellipse(g, x, 293, 5, 3, C.rose);
            ellipse(g, x, 293, 2, 2, C.gold);

        }

        ellipse(g, 320, 293, 25, 9, C.gold);
        ellipse(g, 320, 293, 21, 6, C.rose);

    }

    /* ======================================
       VENTANA
    ====================================== */

    function drawWindow(g, x, y) {

        rect(g, x - 5, y - 5, 106, 119, C.chocolate);
        rect(g, x - 2, y - 2, 100, 113, C.gold);
        rect(g, x + 3, y + 3, 90, 103, C.cream);

        /* CIELO */

        rect(g, x + 8, y + 8, 80, 93, "#dce1d5");

        /* PAISAJE EXTERIOR */

        ellipse(g, x + 29, y + 77, 28, 24, "#a0a58b");
        ellipse(g, x + 67, y + 85, 25, 24, C.olive);

        ellipse(g, x + 22, y + 36, 16, 13, C.pink);
        ellipse(g, x + 38, y + 30, 19, 15, C.rose);
        ellipse(g, x + 65, y + 43, 21, 18, C.pink);

        /* DIVISIONES */

        rect(g, x + 45, y + 5, 5, 100, C.wood);
        rect(g, x + 5, y + 50, 86, 5, C.wood);

        rect(g, x + 10, y + 10, 3, 37, "#ffffff77");
        rect(g, x + 53, y + 10, 3, 37, "#ffffff77");

        /* ALFÉIZAR */

        rect(g, x - 8, y + 107, 112, 7, C.chocolate);
        rect(g, x - 8, y + 107, 112, 2, C.gold);

    }

    /* ======================================
       CORTINAS
    ====================================== */

    function drawCurtains(g, x, y, width, height) {

        rect(g, x - 6, y - 6, width + 12, 5, C.gold);

        ellipse(g, x - 7, y - 4, 4, 4, C.lightGold);

        ellipse(
            g,
            x + width + 7,
            y - 4,
            4,
            4,
            C.lightGold
        );

        for (let i = 0; i < 22; i += 4) {

            const color = i % 8 === 0
                ? C.burgundy
                : C.wine;

            rect(g, x + i, y, 4, height, color);

            rect(
                g,
                x + width - i - 4,
                y,
                4,
                height,
                color
            );

        }

        /* CENEFA */

        for (let i = 0; i < width; i += 15) {

            ellipse(
                g,
                x + i + 7,
                y + 4,
                9,
                11,
                C.burgundy
            );

            ellipse(
                g,
                x + i + 7,
                y + 2,
                6,
                7,
                C.wine
            );

        }

        /* LAZOS DORADOS */

        rect(g, x, y + 62, 22, 4, C.gold);

        rect(
            g,
            x + width - 22,
            y + 62,
            22,
            4,
            C.gold
        );

        rect(g, x + 10, y + 66, 3, 11, C.lightGold);

        rect(
            g,
            x + width - 13,
            y + 66,
            3,
            11,
            C.lightGold
        );

    }

    /* ======================================
       PEQUEÑAS TARTAS
    ====================================== */

    function drawPastry(g, x, y, color) {

        ellipse(g, x, y + 4, 15, 4, C.gold);

        rect(g, x - 11, y - 10, 22, 12, C.chocolate);

        rect(g, x - 10, y - 8, 20, 9, color);

        rect(g, x - 10, y - 4, 20, 3, C.ivory);

        ellipse(g, x, y - 10, 11, 4, C.cream);

        ellipse(g, x, y - 14, 3, 3, C.burgundy);

        rect(g, x, y - 18, 1, 4, C.olive);

    }

    /* ======================================
       MACARONS DE EXPOSICIÓN
    ====================================== */

    function drawMacaron(g, x, y, color) {

        ellipse(g, x, y + 3, 8, 4, C.chocolate);

        ellipse(g, x, y + 2, 7, 3, color);

        rect(g, x - 6, y - 1, 12, 2, C.ivory);

        ellipse(g, x, y - 3, 8, 4, color);

        rect(g, x - 4, y - 5, 5, 1, C.white);

    }

    /* ======================================
       ESTANTERÍAS
    ====================================== */

    function drawShelf(g, x, y, width) {

        rect(g, x - 3, y, width + 6, 7, C.chocolate);

        rect(g, x, y, width, 3, C.wood);

        rect(g, x, y, width, 1, C.gold);

        rect(g, x + 7, y + 7, 5, 9, C.wood);

        rect(
            g,
            x + width - 12,
            y + 7,
            5,
            9,
            C.wood
        );

    }

    function drawBakeryShelves(g, x, y) {

        /* MARCO */

        rect(g, x, y, 126, 112, C.chocolate);

        rect(g, x + 4, y + 4, 118, 104, C.gold);

        rect(g, x + 8, y + 8, 110, 96, "#b89476");

        /* ESTANTE SUPERIOR */

        drawPastry(g, x + 28, y + 39, C.pink);

        drawPastry(g, x + 63, y + 39, C.cream);

        drawPastry(g, x + 98, y + 39, C.wine);

        drawShelf(g, x + 9, y + 44, 108);

        /* ESTANTE INFERIOR */

        const colors = [
            C.pink,
            C.cream,
            "#b7bd98",
            "#b78e72"
        ];

        for (let i = 0; i < 4; i++) {

            drawMacaron(
                g,
                x + 23 + i * 26,
                y + 78,
                colors[i]
            );

            drawMacaron(
                g,
                x + 23 + i * 26,
                y + 69,
                colors[i]
            );

        }

        drawShelf(g, x + 9, y + 84, 108);

    }

    /* ======================================
       VITRINAS
    ====================================== */

    function drawDisplayCase(g, x, y, width) {

        /* MUEBLE INFERIOR */

        rect(g, x, y + 45, width, 45, C.chocolate);

        rect(g, x + 4, y + 49, width - 8, 36, C.wood);

        for (let i = 10; i < width - 20; i += 36) {

            rect(g, x + i, y + 54, 29, 25, C.gold);

            rect(g, x + i + 2, y + 56, 25, 21, C.rose);

            ellipse(
                g,
                x + i + 14,
                y + 66,
                3,
                2,
                C.lightGold
            );

        }

        /* PATAS */

        rect(g, x + 5, y + 90, 8, 8, C.chocolate);

        rect(
            g,
            x + width - 13,
            y + 90,
            8,
            8,
            C.chocolate
        );

        /* VIDRIO */

        rect(g, x, y, width, 45, C.gold);

        rect(
            g,
            x + 3,
            y + 3,
            width - 6,
            39,
            C.glass
        );

        /* PASTELES EN EXPOSICIÓN */

        for (let i = 0; i < 4; i++) {

            const px = x + 22 + i * (width - 44) / 3;

            LudoArt.drawCupcake(
                g,
                px,
                y + 25,
                ["rose", "vanilla", "burgundy", "chocolate"][i],
                .65
            );

        }

        /* REFLEJOS */

        rect(
            g,
            x + 8,
            y + 7,
            width - 16,
            2,
            "#ffffffaa"
        );

        line(
            g,
            x + 9,
            y + 9,
            x + 20,
            y + 27,
            "#ffffff88"
        );

        rect(g, x, y + 42, width, 5, C.chocolate);

        rect(g, x - 3, y - 3, width + 6, 5, C.wood);

    }

    /* ======================================
       LÁMPARAS VINTAGE
    ====================================== */

    function drawLamp(g, x, y) {

        if (typeof g.glow === "function") {

            g.glow(x, y + 16, 32, "#ffe5a6");

        }

        rect(g, x - 3, y - 13, 6, 21, C.gold);

        ellipse(g, x, y - 13, 6, 6, C.chocolate);

        g.polygon([
            [x - 8, y],
            [x + 8, y],
            [x + 15, y + 20],
            [x - 15, y + 20]
        ], C.gold);

        g.polygon([
            [x - 6, y + 2],
            [x + 6, y + 2],
            [x + 11, y + 17],
            [x - 11, y + 17]
        ], "#f8dda0");

        rect(g, x - 15, y + 20, 30, 3, C.chocolate);

        ellipse(g, x, y + 23, 5, 3, C.lightGold);

    }

    /* ======================================
       CARTEL DE LA PASTELERÍA
    ====================================== */

    function drawBakerySign(g) {

        rect(g, 228, 20, 184, 38, C.chocolate);

        rect(g, 231, 23, 178, 32, C.gold);

        rect(g, 234, 26, 172, 26, C.burgundy);

        g.ctx.save();

        g.ctx.fillStyle = C.lightGold;

        g.ctx.font = "13px Georgia";

        g.ctx.textAlign = "center";

        g.ctx.textBaseline = "middle";

        g.ctx.fillText(
            "La Pastelería Antigua",
            320,
            39
        );

        g.ctx.restore();

    }

    /* ======================================
       MACETAS CON FLORES
    ====================================== */

    function drawFlowers(g, x, y) {

        ellipse(g, x, y + 3, 14, 4, C.chocolate);

        g.polygon([
            [x - 12, y - 18],
            [x + 12, y - 18],
            [x + 8, y + 2],
            [x - 8, y + 2]
        ], C.wood);

        rect(g, x - 12, y - 20, 24, 5, C.gold);

        for (let i = -9; i <= 9; i += 6) {

            line(
                g,
                x + i,
                y - 20,
                x + i,
                y - 37,
                C.olive
            );

            ellipse(
                g,
                x + i - 3,
                y - 27,
                4,
                2,
                C.olive
            );

            ellipse(
                g,
                x + i,
                y - 37,
                6,
                5,
                i % 2 === 0 ? C.pink : C.rose
            );

            ellipse(
                g,
                x + i,
                y - 37,
                2,
                2,
                C.gold
            );

        }

    }

    /* ======================================
       CREAR INTERIOR COMPLETO
    ====================================== */

    function createInterior() {

        const g = PixelEngine.create(
            640,
            340,
            { resolution: 2 }
        );

        drawWalls(g);

        drawFloor(g);

        drawCarpet(g);

        /* VENTANAS CENTRALES */

        drawWindow(g, 211, 68);

        drawWindow(g, 333, 68);

        drawCurtains(g, 207, 65, 104, 113);

        drawCurtains(g, 329, 65, 104, 113);

        /* ESTANTERÍAS */

        drawBakeryShelves(g, 25, 49);

        drawBakeryShelves(g, 489, 49);

        /* VITRINAS */

        drawDisplayCase(g, 17, 165, 158);

        drawDisplayCase(g, 465, 165, 158);

        /* DECORACIONES */

        drawLamp(g, 180, 65);

        drawLamp(g, 460, 65);

        drawFlowers(g, 192, 242);

        drawFlowers(g, 448, 242);

        drawBakerySign(g);

        g.canvas.className = "bakery-interior-canvas";

        return g.canvas;

    }

    /* ======================================
       CONEJITOS PERSONALIZADOS
    ====================================== */

    function createBunny(key, original) {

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

        const wrapper = element(
            "div",
            "bakery-bunny bakery-bunny-" + key
        );

        const portrait = element(
            "div",
            "bakery-bunny-portrait"
        );

        const name = element(
            "span",
            "bakery-bunny-name",
            bunny.name
        );

        wrapper.append(portrait, name);

        BunnyCharacters.mount(bunny, portrait);

        BunnyCharacters.render(bunny, 0);

        if (!reducedMotion) {

            const stop = BunnyCharacters.animate(bunny);

            if (typeof stop === "function") {
                animationStops.push(stop);
            }

        }

        wrapper.addEventListener("click", () => {

            BunnyExpressions.set(bunny, "love", 1800);

        });

        bunnies[key] = bunny;

        return wrapper;

    }

    /* ======================================
       ENCABEZADO
    ====================================== */

    function createHeader() {

        const header = element(
            "header",
            "bakery-header"
        );

        header.append(

            button(
                "bakery-back",
                "← Volver al pueblo",
                requestExit
            ),

            element(
                "div",
                "bakery-ornament",
                "❦"
            ),

            element(
                "p",
                "bakery-chapter",
                "LA SALA DE JUEGOS ENCANTADA"
            ),

            element(
                "h1",
                "bakery-title",
                "La Pastelería Antigua"
            ),

            element(
                "p",
                "bakery-subtitle",
                "Un poco de dulzura en cada aventura."
            )

        );

        return header;

    }

    /* ======================================
       ESCENARIO
    ====================================== */

    function createScene() {

        const scene = element(
            "div",
            "bakery-scene"
        );

        scene.append(

            createInterior(),

            createBunny(
                "rosie",
                BunnyCharacters.roseBunny
            ),

            createBunny(
                "cherry",
                BunnyCharacters.burgundyBunny
            )

        );

        return scene;

    }

    /* ======================================
       TARJETAS DE JUGADORES
    ====================================== */

    function createPlayerCard(player) {

        const card = element(
            "article",
            "bakery-player-card team-" + player.team
        );

        const icon = element(
            "div",
            "bakery-player-icon"
        );

        icon.append(
            LudoArt.createToken(player.team)
        );

        const name = element(
            "h3",
            "bakery-player-name",
            player.name
        );

        const team = element(
            "p",
            "bakery-team-name",
            SweetRoyalLudo.TEAMS[player.team].name
        );

        const progress = element(
            "div",
            "bakery-player-progress"
        );

        for (let i = 0; i < 4; i++) {

            const heart = element(
                "span",
                "bakery-progress-heart",
                "♡"
            );

            progress.append(heart);

        }

        const captures = element(
            "p",
            "bakery-captures",
            "Capturas: 0"
        );

        card.append(
            icon,
            name,
            team,
            progress,
            captures
        );

        elements.players[player.id] = {

            card,
            progress,
            captures

        };

        return card;

    }

    /* ======================================
       TABLERO INTERACTIVO
    ====================================== */

    function createBoard() {

        const frame = element(
            "div",
            "bakery-board-frame"
        );

        const board = element(
            "div",
            "bakery-board"
        );

        board.append(
            LudoArt.createBoard()
        );

        const tokenLayer = element(
            "div",
            "bakery-token-layer"
        );

        board.append(tokenLayer);

        frame.append(board);

        elements.board = board;

        elements.tokenLayer = tokenLayer;

        return frame;

    }

    /* ======================================
       CREAR FICHAS INTERACTIVAS
    ====================================== */

    function createTokens(state) {

        elements.tokenLayer.replaceChildren();

        tokenElements.clear();

        state.players.forEach(player => {

            player.tokens.forEach(token => {

                const node = button(

                    "bakery-token team-" + player.team,

                    "",

                    () => {

                        move(token.id);

                    }

                );

                node.dataset.token = token.id;

                node.setAttribute(
                    "aria-label",
                    player.name +
                    ", pastelito " +
                    token.number
                );

                node.append(
                    LudoArt.createToken(player.team)
                );

                const number = element(
                    "span",
                    "bakery-token-number",
                    token.number
                );

                node.append(number);

                elements.tokenLayer.append(node);

                tokenElements.set(
                    token.id,
                    node
                );

            });

        });

    }

    /* ======================================
       ACTUALIZAR POSICIONES

       Las coordenadas se convierten
       a porcentajes para que el tablero
       funcione en cualquier pantalla.
    ====================================== */

    function updateTokens(state) {

        if (!state) return;

        const groups = new Map();

        state.players.forEach(player => {

            player.tokens.forEach((token, index) => {

                const position = LudoArt.getTokenPosition(

                    player.team,

                    token.position,

                    index

                );

                if (!position) return;

                const key = position.x + ":" + position.y;

                if (!groups.has(key)) {

                    groups.set(key, []);

                }

                groups.get(key).push({

                    player,
                    token,
                    position

                });

            });

        });

        groups.forEach(group => {

            group.forEach((item, index) => {

                const { token, position } = item;

                const node = tokenElements.get(token.id);

                if (!node) return;

                /* SEPARAR FICHAS SUPERPUESTAS */

                let offsetX = 0;
                let offsetY = 0;

                if (group.length > 1) {

                    const angle =
                        index * Math.PI * 2 / group.length;

                    offsetX = Math.cos(angle) * 9;

                    offsetY = Math.sin(angle) * 9;

                }

                node.style.left =

                    (position.x + offsetX) /
                    LudoArt.SIZE * 100 + "%";

                node.style.top =

                    (position.y + offsetY) /
                    LudoArt.SIZE * 100 + "%";

                const valid =

                    state.phase === "waiting-token" &&

                    state.validTokens.includes(token.id);

                node.disabled = !valid;

                node.classList.toggle(
                    "selectable",
                    valid
                );

                node.classList.toggle(
                    "finished",
                    token.finished
                );

                node.classList.toggle(
                    "at-home",
                    token.position === -1
                );

                node.classList.toggle(
                    "stacked",
                    group.length > 1
                );

            });

        });

    }

    /* ======================================
       PANEL DEL DADO
    ====================================== */

    function createDicePanel() {

        const panel = element(
            "section",
            "bakery-dice-panel"
        );

        const turnLabel = element(
            "p",
            "bakery-turn-label",
            "TURNO ACTUAL"
        );

        const turnName = element(
            "h3",
            "bakery-turn-name",
            "Rosie"
        );

        const dice = element(
            "div",
            "bakery-dice"
        );

        dice.append(
            LudoArt.createDice(1)
        );

        const roll = button(

            "bakery-roll-button",

            "Lanzar dado ♡",

            () => {

                rollAction();

            }

        );

        const message = element(
            "p",
            "bakery-game-message",
            "Saca un seis para comenzar."
        );

        message.setAttribute(
            "aria-live",
            "polite"
        );

        const timer = element(
            "span",
            "bakery-timer",
            "00:00"
        );

        const turnNumber = element(
            "span",
            "bakery-turn-number",
            "Turno 1"
        );

        const stats = element("div", "bakery-game-stats");
        const countdown = element("div", "bakery-countdown", "Tiempo para decidir: 20 s");
        const choices = element("div", "bakery-choices");
        elements.countdown = countdown;
        elements.choices = choices;

        stats.append(
            timer,
            turnNumber
        );

        panel.append(

            turnLabel,
            turnName,
            dice,
            roll,
            message,
            countdown,
            choices,
            stats

        );

        elements.turnName = turnName;
        elements.dice = dice;
        elements.roll = roll;
        elements.message = message;
        elements.timer = timer;
        elements.turnNumber = turnNumber;

        return panel;

    }

    /* ======================================
       PANEL DE REGLAS
    ====================================== */

    function createRules() {

        const rules = element(
            "details",
            "bakery-rules"
        );

        const title = element(
            "summary",
            "",
            "♡ Cómo jugar"
        );

        const list = element("ul");

        const instructions = [

            "Cada jugador tiene cuatro pastelitos. Tienes 20 segundos para lanzar y otros 20 para elegir ficha; si se acaba el tiempo, pierdes el turno.",

            "Necesitas un seis para sacar un pastelito de su casa.",

            "Selecciona una ficha iluminada para moverla.",

            "Las casillas con corazones y las salidas son seguras.",

            "Si llegas a una casilla ocupada por un rival fuera de una zona segura, su ficha vuelve a casa.",

            "Sacar seis, capturar o llegar a la meta permite lanzar otra vez.",

            "Tres seis consecutivos terminan el turno.",

            "Necesitas el número exacto para llegar a la meta.",

            "Gana quien lleva sus cuatro pastelitos a la tarta central."

        ];

        instructions.forEach(text => {

            list.append(
                element("li", "", text)
            );

        });

        rules.append(title, list);

        return rules;

    }

    /* ======================================
       ACTUALIZAR DADO
    ====================================== */

    function updateDice(value) {

        if (!elements.dice) return;

        diceValue = value;

        elements.dice.replaceChildren(

            LudoArt.createDice(value)

        );

        elements.dice.setAttribute(
            "aria-label",
            "Dado: " + value
        );

    }

    /* ======================================
       MENSAJES DEL JUEGO
    ====================================== */

    function showMessage(text, type = "neutral") {

        if (!elements.message) return;

        elements.message.textContent = text;

        elements.message.dataset.type = type;

    }

    /* ======================================
       ACTUALIZAR INTERFAZ
    ====================================== */

    function updateInterface() {

        const state = gameState();

        if (!state || !container) return;

        const player = state.players[
            state.currentPlayer
        ];

        elements.turnName.textContent =
            player.name;

        elements.turnNumber.textContent =
            "Turno " + state.turnNumber;

        elements.roll.disabled =
            state.phase !== "waiting-roll" || (onlineMode && state.currentPlayer !== Online.seat);

        elements.roll.textContent =

            state.phase === "rolling"

                ? "Lanzando..."

                : state.phase === "waiting-token"

                    ? "Elige un pastelito"

                    : state.phase === "moving"

                        ? "Moviendo..."

                        : state.phase === "finished"

                            ? "Partida terminada"

                            : state.phase === "waiting-turn"

                                ? "Siguiente turno..."

                                : "Lanzar dado ♡";

        state.players.forEach(item => {

            const ui = elements.players[item.id];

            if (!ui) return;

            ui.card.classList.toggle(

                "active",

                item.id === player.id &&
                !state.winner

            );

            ui.captures.textContent =
                "Capturas: " + item.captures;

            [...ui.progress.children]

                .forEach((heart, index) => {

                    const completed =
                        index < item.finishedTokens;

                    heart.textContent =
                        completed ? "♥" : "♡";

                    heart.classList.toggle(
                        "completed",
                        completed
                    );

                });

        });

        updateTokens(state);
        if (elements.choices) {
            elements.choices.replaceChildren();
            if (state.phase === "waiting-token") player.tokens.filter(t => state.validTokens.includes(t.id)).forEach(t => {
                elements.choices.append(button("bakery-choice", "Pastelito " + t.number, () => move(t.id)));
            });
        }
        updateCountdown();
    }

    /* ======================================
       REACCIONES DE LOS CONEJITOS
    ====================================== */

    function react(key, expression, duration = 2000) {

        const bunny = bunnies[key];

        if (!bunny) return;

        BunnyExpressions.set(
            bunny,
            expression,
            duration
        );

        if (reducedMotion) {

            BunnyCharacters.render(bunny, 0);

        }

    }

    /* ======================================
       REGISTRAR EVENTOS
    ====================================== */

    function listen(name, callback) {

        const eventName = "ludo:" + name;

        const handler = event => {

            if (!container) return;

            callback(event.detail);

        };

        document.addEventListener(
            eventName,
            handler
        );

        listeners.push({
            eventName,
            handler
        });

    }

    /* ======================================
       CONECTAR MOTOR DEL JUEGO
    ====================================== */

    function connectEvents() {

        listen("started", ({ state }) => {

            createTokens(state);

            updateDice(1);

            updateInterface();

            showMessage(

                "Es el turno de " +
                state.players[0].name +
                ". ¡Mucha suerte!",

                "neutral"

            );

        });

        listen("rolling", ({ playerId }) => {

            elements.dice.classList.add("rolling");

            showMessage("¡Que tengas suerte!");

            react(playerId, "excited", 1200);

            updateInterface();

        });

        listen("dice-animation", ({ value }) => {

            updateDice(value);

        });

        listen("dice-result", ({ value, playerId }) => {

            elements.dice.classList.remove("rolling");

            updateDice(value);

            if (value === 6) {

                react(playerId, "happy", 1800);

                showMessage(
                    "¡Un seis! ♡",
                    "success"
                );

            } else {

                showMessage(
                    "Sacaste un " + value + "."
                );

            }

            updateInterface();

        });

        listen("select-token", ({ playerId }) => {

            showMessage(
                "Elige uno de tus pastelitos iluminados."
            );

            react(playerId, "thinking", 2000);

            updateInterface();

        });

        listen("no-moves", ({ playerId }) => {

            react(playerId, "sad", 1000);

            updateInterface();

        });

        listen("move-start", ({ tokenId }) => {

            updateInterface();

            const node = tokenElements.get(tokenId);

            if (node) {

                node.classList.add("moving");

            }

        });

        listen("token-step", () => {

            updateInterface();

        });

        listen("move-end", ({ tokenId }) => {

            const node = tokenElements.get(tokenId);

            if (node) {

                node.classList.remove("moving");

            }

            updateInterface();

        });

        listen("capture", ({ playerId, captured }) => {

            react(playerId, "excited", 2200);

            captured.forEach(item => {

                react(item.playerId, "surprised", 1800);

            });

            updateInterface();

        });

        listen("token-finished", ({ playerId }) => {

            react(playerId, "love", 2200);

            updateInterface();

        });

        listen("message", ({ text, type }) => {

            showMessage(text, type);

            updateInterface();

        });

        listen("extra-turn", ({ reason }) => {

            const messages = {

                six: "¡Puedes lanzar otra vez!",

                capture: "¡Captura! Tienes otro lanzamiento.",

                finish: "¡Pastelito en la meta! Lanza otra vez."

            };

            showMessage(
                messages[reason] || "Turno adicional.",
                "success"
            );

            updateInterface();

        });

        listen("turn", ({ playerName, extra }) => {

            showMessage(

                extra

                    ? playerName + ", vuelve a lanzar."

                    : "Ahora es el turno de " + playerName + "."

            );

            updateInterface();

        });

        listen("finished", result => {

            updateInterface();

            celebrate(result);

        });

    }

    /* ======================================
       RELOJ
    ====================================== */

    function updateCountdown() {
        if (!elements.countdown) return;
        const seconds = onlineMode ? Math.max(0,Math.ceil(((gameState()?.deadline||Online.now())-Online.now())/1000)) : SweetRoyalLudo.getRemainingSeconds();
        elements.countdown.textContent = seconds === null ? "Tiempo en pausa durante la animación" : "Tiempo para decidir: " + seconds + " s";
        elements.countdown.classList.toggle("urgent", seconds !== null && seconds <= 5);
    }
    function startClock() {

        clearInterval(clock);

        clock = setInterval(() => {

            updateCountdown();
            if (!elements.timer) return;

            elements.timer.textContent =

                SweetRoyalLudo.formatTime(

                    onlineMode ? Math.max(0,Math.floor((Online.now()-(gameState()?.startedAt||Online.now()))/1000)) : SweetRoyalLudo.getElapsedSeconds()

                );

        }, 200);

    }

    /* ======================================
       CELEBRACIÓN
    ====================================== */

    function celebrate(result) {

        if (!container) return;

        react(result.winner, "excited", 5000);

        const other = result.winner === "rosie"
            ? "cherry"
            : "rosie";

        react(other, "happy", 5000);

        const overlay = element(
            "div",
            "bakery-celebration"
        );

        const hearts = element(
            "div",
            "bakery-floating-hearts"
        );

        for (let i = 0; i < 30; i++) {

            const heart = element(

                "span",

                "bakery-floating-heart",

                i % 3 === 0 ? "✦" : "♡"

            );

            heart.style.left =
                Math.random() * 100 + "%";

            heart.style.animationDelay =
                Math.random() * 5 + "s";

            heart.style.fontSize =
                15 + Math.random() * 25 + "px";

            hearts.append(heart);

        }

        const panel = element(
            "div",
            "bakery-victory-panel"
        );

        panel.setAttribute("role", "dialog");

        panel.setAttribute("aria-modal", "true");

        panel.setAttribute(
            "aria-label",
            "Resultado de la partida"
        );

        const trophy = element(
            "div",
            "bakery-victory-trophy"
        );

        trophy.append(
            LudoArt.createToken(result.team)
        );

        const title = element(
            "h2",
            "bakery-victory-title",
            "¡Dulce victoria real!"
        );

        const winner = element(
            "h3",
            "bakery-victory-winner",
            result.winnerName + " ♡"
        );

        const message = element(
            "p",
            "bakery-victory-message",
            "¡Tus cuatro pastelitos llegaron a la gran tarta!"
        );

        const stats = element(
            "div",
            "bakery-victory-stats"
        );

        const results = [

            ["Tiempo", result.time],

            ["Capturas", result.captures],

            ["Movimientos", result.moves],

            ["Lanzamientos", result.rolls]

        ];

        results.forEach(([label, value]) => {

            const stat = element(
                "div",
                "bakery-victory-stat"
            );

            stat.append(

                element("span", "", label),

                element("strong", "", value)

            );

            stats.append(stat);

        });

        const reward = element(

            "p",

            "bakery-victory-reward",

            result.victories === null

                ? "¡Una dulce victoria!"

                : "✦ Victoria guardada · " +
                  result.victories +
                  " victorias acumuladas"

        );

        const again = button(

            "bakery-primary-button",

            "Jugar otra vez ♡",

            () => {

                overlay.remove();

                restartGame(false);

            }

        );

        const back = button(

            "bakery-secondary-button",

            "Volver al pueblo",

            () => {

                close();

            }

        );

        panel.append(

            trophy,
            title,
            winner,
            message,
            countdown,
            choices,
            stats,
            reward,
            again,
            back

        );

        overlay.append(
            hearts,
            panel
        );

        container.append(overlay);

        again.focus();

    }

    /* ======================================
       REINICIAR PARTIDA
    ====================================== */

    function restartGame(confirmRestart = true) {

        const state = gameState();

        if (

            confirmRestart &&

            state &&

            !state.winner &&

            state.players.some(player => player.rolls > 0)

        ) {

            const accepted = window.confirm(

                "¿Quieres comenzar una nueva partida?"

            );

            if (!accepted) return;

        }

        container

            .querySelectorAll(".bakery-celebration")

            .forEach(node => node.remove());

        elements.dice.classList.remove("rolling");

        elements.timer.textContent = "00:00";

        if(onlineMode) Online.restartLudo(); else SweetRoyalLudo.restart();

        startClock();

    }

    /* ======================================
       SOLICITAR SALIDA
    ====================================== */

    function requestExit() {

        const state = gameState();

        if (

            state &&

            !state.winner &&

            state.players.some(player => player.rolls > 0)

        ) {

            const accepted = window.confirm(

                "Si vuelves al pueblo, perderás el progreso de esta partida. ¿Continuar?"

            );

            if (!accepted) return;

        }

        close();

    }

    /* ======================================
       CREAR INTERFAZ COMPLETA
    ====================================== */

    function createGameInterface(state) {

        const content = element(
            "section",
            "bakery-content"
        );

        const title = element(
            "h2",
            "bakery-section-title",
            "Ludo Real de Pastelitos"
        );

        const subtitle = element(
            "p",
            "bakery-game-subtitle",
            "Cuatro pastelitos, una dulce aventura."
        );

        const players = element(
            "div",
            "bakery-players"
        );

        elements.players = {};

        state.players.forEach(player => {

            players.append(
                createPlayerCard(player)
            );

        });

        const layout = element(
            "div",
            "bakery-game-layout"
        );

        layout.append(

            createBoard(),

            createDicePanel()

        );

        const controls = element(
            "div",
            "bakery-game-controls"
        );

        controls.append(

            button(

                "bakery-secondary-button",

                "Reiniciar partida",

                () => restartGame()

            )

        );

        content.append(

            title,
            subtitle,
            players,
            layout,
            controls,
            createRules()

        );

        return content;

    }

    /* ======================================
       ABRIR PASTELERÍA
    ====================================== */

    function open(target, options = {}) {

        const host = typeof target === "string"

            ? document.getElementById(target)

            : target;

        if (!host) {

            throw new Error(

                "No se encontró el contenedor de la pastelería."

            );

        }

        if (container) {

            close(false);

        }

        exitCallback = options.onExit || null;
        onlineMode = !!options.online; lastOnlineRoll=-1;

        elements = {};

        bunnies = {};

        diceValue = 1;

        container = element(
            "div",
            "vintage-bakery"
        );

        host.append(container);

        const state = onlineMode ? Online.ludoState() : SweetRoyalLudo.start({

            playerOne: BunnyCharacters.roseBunny.name,

            playerTwo: BunnyCharacters.burgundyBunny.name

        });

        container.append(

            createHeader(),

            createScene(),

            createGameInterface(state),

            element(

                "footer",

                "bakery-footer",

                "❦ Two hearts, one magical world ❦"

            )

        );

        if(!onlineMode) connectEvents();

        createTokens(state);

        updateDice(1);

        updateInterface();

        showMessage(

            "Es el turno de " +

            state.players[0].name +

            ". Saca un seis para comenzar."

        );

        startClock();

        return container;

    }

    /* ======================================
       CERRAR PASTELERÍA
    ====================================== */

    function close(notify = true) {

        const callback = exitCallback;

        exitCallback = null;

        clearInterval(clock);

        clock = null;

        listeners.forEach(({ eventName, handler }) => {

            document.removeEventListener(

                eventName,

                handler

            );

        });

        listeners = [];

        animationStops.forEach(stop => {

            stop();

        });

        animationStops = [];

        clearInterval(diceAnimation); diceAnimation=null;
        if(!onlineMode) SweetRoyalLudo.destroy();
        onlineMode=false;

        tokenElements.clear();

        if (container) {

            container.remove();

        }

        container = null;

        elements = {};

        bunnies = {};

        if (notify && typeof callback === "function") {

            callback();

        }

    }

    /* ======================================
       API PÚBLICA
    ====================================== */

    function refreshOnline(){if(!onlineMode||!container)return;const s=gameState();if(!s)return;updateInterface();const count=s.players.reduce((n,p)=>n+p.rolls,0);if(count!==lastOnlineRoll){clearInterval(diceAnimation);lastOnlineRoll=count;if(s.dice&&count>0){let frames=0;elements.dice.classList.add('rolling');diceAnimation=setInterval(()=>{if(++frames>=7){clearInterval(diceAnimation);elements.dice.classList.remove('rolling');updateDice(s.dice);}else updateDice(1+Math.floor(Math.random()*6));},80);}else updateDice(1);}showMessage(s.phase==='finished'?'¡Partida terminada! Ganó '+s.players[s.winner].name:s.currentPlayer!==Online.seat?'Esperando a '+s.players[s.currentPlayer].name+'…':s.phase==='waiting-token'?'Elegí un pastelito resaltado.':'Es tu turno. ¡Lanzá el dado!');}
    return {
        refreshOnline,
        open,

        close,

        createInterior

    };

})();