/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   EL ROSAL VILLAGE
========================================== */

const RosewoodVillage = (() => {

    const W = 640;
    const H = 750;

    const D = VillageDecorations;
    const B = VillageBuildings;

    let g;
    let background;
    const treeSprites = new Map();
    let container;
    let active = false;
    let running = false;
    let selected = 0;
    let previousTime = null;

    const keys = new Set();

    const players = [];

    /* ======================================
       LUGARES DEL PUEBLO
    ====================================== */

    const places = [
 {id:"church",name:"Iglesia del Rosal",description:"Un lugar para celebrar juntos",x:105,y:665,w:130,h:120,entranceX:170,entranceY:682},
 {id:"homeshop",name:"Tienda del Hogar",description:"Compra decoraciones con monedas",x:410,y:665,w:130,h:100,entranceX:475,entranceY:682},

        {
            id: "cottage",
            name: "Casita del Rosal",
            description: "Nuestra pequeña casita compartida.",
            x: 268,
            y: 135,
            w: 104,
            h: 115,
            entranceX: 320,
            entranceY: 151
        },

        {
            id: "puzzle",
            name: "La Galería Real",
            description: "Rompecabezas para resolver juntos.",
            x: 38,
            y: 246,
            w: 120,
            h: 111,
            entranceX: 98,
            entranceY: 264
        },

        {
            id: "ludo",
            name: "La Pastelería Antigua",
            description: "Ludo Real de Pastelitos: una dulce competencia.",
            x: 474,
            y: 246,
            w: 128,
            h: 122,
            entranceX: 538,
            entranceY: 264
        },

        {
            id: "boutique",
            name: "La Pequeña Boutique",
            description: "Accesorios y pequeños tesoros.",
            x: 48,
            y: 380,
            w: 102,
            h: 100,
            entranceX: 99,
            entranceY: 398
        },

        {
            id: "memory",
            name: "Jardín de Mariposas",
            description: "Encuentren las parejas de mariposas.",
            x: 482,
            y: 365,
            w: 110,
            h: 76,
            entranceX: 537,
            entranceY: 383
        },

        {
            id: "garden",
            name: "El Jardín Secreto",
            description: "Un jardín para decorar entre los dos.",
            x: 460,
            y: 480,
            w: 140,
            h: 65,
            entranceX: 530,
            entranceY: 498
        },

        {
            id: "fountain",
            name: "La Fuente de los Deseos",
            description: "El lugar de nuestros deseos y recompensas.",
            x: 284,
            y: 285,
            w: 72,
            h: 60,
            entranceX: 320,
            entranceY: 306
        }

    ];

    /* ======================================
       ÁRBOLES DEL ESCENARIO
    ====================================== */

    const trees = [

        { x: 40, y: 86, type: "cherry", seed: 2 },
        { x: 106, y: 81, type: "cherry", seed: 3 },
        { x: 176, y: 96, type: "oak", seed: 4 },
        { x: 232, y: 83, type: "cherry", seed: 5 },

        { x: 408, y: 83, type: "cherry", seed: 6 },
        { x: 469, y: 91, type: "oak", seed: 7 },
        { x: 535, y: 82, type: "cherry", seed: 8 },
        { x: 594, y: 82, type: "cherry", seed: 9 },

        { x: 36, y: 300, type: "oak", seed: 10 },
        { x: 207, y: 208, type: "cherry", seed: 11 },
        { x: 430, y: 208, type: "cherry", seed: 12 },
        { x: 604, y: 300, type: "oak", seed: 13 },

        { x: 190, y: 352, type: "cherry", seed: 14 },
        { x: 418, y: 352, type: "cherry", seed: 15 },

        { x: 48, y: 484, type: "cherry", seed: 16 },
        { x: 272, y: 489, type: "oak", seed: 17 },
        { x: 398, y: 495, type: "cherry", seed: 18 },
        { x: 611, y: 487, type: "oak", seed: 19 }

    ];

    /* ======================================
       CREAR CAMINOS Y DECORACIONES
    ====================================== */

    function createBackground() {

        background = PixelEngine.create(W, H, { resolution: 2 });

        const bg = background;

        D.grass(bg, W, H);

        // Senderos de piedra recortados sobre curvas, sin uniones rectangulares.
        function trail(points, width, seed) {
            const c = bg.ctx;
            c.save(); c.beginPath();
            c.moveTo(...points[0]);
            for (let i=1;i<points.length-1;i++) {
                const p=points[i], n=points[i+1];
                c.quadraticCurveTo(p[0],p[1],(p[0]+n[0])/2,(p[1]+n[1])/2);
            }
            c.lineTo(...points[points.length-1]);
            c.lineWidth=width; c.lineCap='round'; c.lineJoin='round';
            // Paint stone texture on a transparent layer, mask it with the trail.
            const layer=PixelEngine.create(W,H,{resolution:2});
            D.stonePath(layer,0,0,W,H,seed);
            layer.ctx.globalCompositeOperation="destination-in";
            c.restore();
            const mask=PixelEngine.create(W,H,{resolution:2}); const k=mask.ctx;
            k.beginPath();k.moveTo(...points[0]);for(let i=1;i<points.length-1;i++){const p=points[i],n=points[i+1];k.quadraticCurveTo(p[0],p[1],(p[0]+n[0])/2,(p[1]+n[1])/2);}k.lineTo(...points[points.length-1]);k.lineWidth=width;k.lineCap='round';k.lineJoin='round';k.strokeStyle='#fff';k.stroke();
            layer.ctx.drawImage(mask.canvas,0,0,W,H); layer.ctx.globalCompositeOperation='source-over';
            bg.drawLayer(layer);
        }
        trail([[320,530],[320,700],[170,700]],26,19);trail([[320,700],[475,700]],26,20);
        trail([[320,140],[310,190],[320,260],[340,340],[310,410],[320,530]],28,10);
        trail([[98,246],[110,264],[205,255],[320,270],[420,260],[538,264],[538,246]],26,11);
        trail([[99,380],[100,401],[210,399],[310,410],[420,400],[537,383],[537,365]],25,12);
        trail([[420,400],[490,420],[530,448],[530,500]],23,13);
        trail([[310,410],[260,425],[230,458],[175,458],[120,458]],18,14);
        bg.ellipse(320,278,49,36,'#a99a80');
        for(let y=-30;y<=30;y+=7) for(let x=-42;x<=42;x+=9) if((x/44)**2+(y/32)**2<1) bg.roundedRect(320+x,278+y,8,6,2,'#d3c6af');
        D.fence(bg,10,110,224); D.fence(bg,405,110,224);
        D.fence(bg,12,518,270); D.fence(bg,365,518,263);
        const patches=[[20,125],[145,120],[210,150],[370,150],[570,120],[170,235],[410,230],[25,315],[225,325],[380,335],[570,305],[45,460],[90,490],[205,480],[350,470],[390,450],[465,330],[465,350],[570,330],[570,350],[465,465],[565,465],[350,500]];
        patches.forEach(([x,y],i)=>D.flowerPatch(bg,x,y,30+i));
        for(const [x,y] of [[450,470],[565,470]]) {
            bg.roundedRect(x,y,35,20,3,'#88634f');
            for(let i=0;i<4;i++) D.wildflower(bg,x+5+i*8,y+15,'pink');
        }
        [[65,465],[205,350],[390,475],[245,175]].forEach(([x,y],i)=>D.strawberryPatch(bg,x,y,80+i));
        [[70,475],[270,485],[405,480],[195,210]].forEach(([x,y])=>{D.mushroom(bg,x,y,.8);D.mushroom(bg,x+6,y+3,.55);});
        // Café terrace: stone patio, two small wrought-iron tables and stools.
        D.stonePath(bg,400,160,65,55,99);
        for(const [x,y] of [[416,180],[447,198]]) {
            bg.shadow(x,y+8,12,4);bg.rect(x-1,y,2,10,'#49302b');bg.ellipse(x,y,10,5,'#49302b');bg.ellipse(x,y-1,9,4,'#f1e3ce');bg.rect(x-2,y-3,4,3,'#591d35');
            for(const dx of [-13,13]) {bg.rect(x+dx-1,y+6,2,5,'#49302b');bg.ellipse(x+dx,y+5,4,2,'#88634f');}
        }

    }

    /* ======================================
       CARTELES
    ====================================== */

    function label(text, x, y) {

        g.ctx.save();

        g.ctx.font = "bold 8px Georgia";

        const width = Math.ceil(

            g.ctx.measureText(text).width

        ) + 12;

        g.roundedRect(

            Math.round(x - width / 2),

            y - 7,

            width,

            14,

            2,

            "#49302B"

        );

        g.roundedRect(

            Math.round(x - width / 2) + 1,

            y - 6,

            width - 2,

            12,

            2,

            "#F1E3CE"

        );

        g.ctx.fillStyle = "#591D35";

        g.ctx.textAlign = "center";

        g.ctx.textBaseline = "middle";

        g.ctx.fillText(text, x, y);

        g.ctx.restore();

    }

    /* ======================================
       DIBUJAR CONEJITO
    ====================================== */

    function drawPlayer(player, index, time) {

        const bunny = player.bunny;

        BunnyCharacters.render(bunny, time);

        const x = Math.round(player.x);

        const y = Math.round(player.y);

        /* INDICADOR DEL JUGADOR ACTIVO */

        if (index === selected) {

            g.ellipse(
                x, y,
                15, 5,
                "#B49A68"
            );

            g.ellipse(
                x, y - 1,
                12, 3,
                "#E4CEA0"
            );

        }

        g.ctx.imageSmoothingEnabled = false;

        g.ctx.drawImage(

            bunny.renderer.canvas,

            x - 22,

            y - 40,

            44,

            44

        );


    }

    /* ======================================
       DIBUJAR EL MUNDO
    ====================================== */

    function draw(time) {

        g.ctx.clearRect(0, 0, W, H);

        g.ctx.drawImage(

            background.canvas,

            0, 0, W, H

        );

        /* ESTANQUE */

        D.pond(
            g,
            175, 458,
            43, 23,
            time
        );
        D.bridge(g,175,452,92);

        /* OBJETOS ORDENADOS POR PROFUNDIDAD */

        const objects = [];
 for(const p of places.filter(p=>["church","homeshop"].includes(p.id))) objects.push({y:p.y,draw:()=>{VillageV5.build(g,p.x,p.y,p.id);label(p.name,p.x+65,p.y-125);}});

        trees.forEach(tree => {

            objects.push({

                y: tree.y,

                draw: () => {

                    if (!treeSprites.has(tree.seed)) {
                        const sprite=PixelEngine.create(100,100,{resolution:2});
                        (tree.type==='cherry'?D.cherryTree:D.oakTree)(sprite,50,83,tree.seed);
                        treeSprites.set(tree.seed,sprite);
                    }
                    g.drawLayer(treeSprites.get(tree.seed),tree.x-50,tree.y-83);

                }

            });

        });

        /* EDIFICIOS */

        objects.push({

            y: 135,

            draw: () => B.cottage(
                g, 268, 135, time
            )

        });

        objects.push({

            y: 246,

            draw: () => B.gallery(
                g, 38, 246
            )

        });

        objects.push({

            y: 246,

            draw: () => B.bakery(
                g, 474, 246, time
            )

        });

        objects.push({

            y: 380,

            draw: () => B.boutique(
                g, 48, 380
            )

        });

        objects.push({

            y: 285,

            draw: () => B.wishingFountain(
                g, 320, 285, time
            )

        });

        /* ARCOS */

        objects.push({

            y: 365,

            draw: () => {

                B.gardenArch(g, 515, 365);

                label(
                    "MARIPOSAS",
                    537,
                    299
                );

            }

        });

        objects.push({

            y: 480,

            draw: () => {

                B.gardenArch(g, 508, 480);

                label(
                    "JARDÍN SECRETO",
                    530,
                    415
                );

            }

        });

        /* FAROLES */

        [

            [288, 185],
            [352, 185],
            [177, 282],
            [463, 282],
            [270, 365],
            [370, 365]

        ].forEach(([x, y]) => {

            objects.push({

                y,

                draw: () => D.lamp(g, x, y)

            });

        });

        /* BANCOS */

        objects.push({

            y: 329,

            draw: () => D.bench(g, 229, 329)

        });

        objects.push({

            y: 329,

            draw: () => D.bench(g, 380, 329)

        });

        objects.push({ y: 493, draw: () => D.bench(g, 230, 493) });

        /* ROSALES */

        [

            [250, 140],
            [390, 140],
            [170, 247],
            [460, 247],
            [265, 320],
            [375, 320],
            [167, 385],
            [455, 390]

        ].forEach(([x, y], index) => {

            objects.push({

                y,

                draw: () => D.roseBush(
                    g, x, y, index + 40
                )

            });

        });

        /* CONEJITOS */

        players.forEach((player, index) => {

            objects.push({

                y: player.y,

                draw: () => drawPlayer(
                    player,
                    index,
                    time
                )

            });

        });

        /* PROFUNDIDAD */

        objects.sort((a, b) => a.y - b.y);

        objects.forEach(object => object.draw());
        players.forEach((p,i)=>{
            const other=players[1-i];
            const close=other && Math.abs(p.x-other.x)<85 && Math.abs(p.y-other.y)<30;
            label(p.bunny.name,p.x,p.y+10+(close?i*15:0));
        });

        /* MARIPOSAS */

        for (let i = 0; i < 7; i++) {

            const x = 535 + Math.round(

                Math.sin(time * .5 + i * 2) * 65

            );

            const y = 330 + Math.round(

                Math.cos(time * .7 + i) * 23

            );

            D.butterfly(

                g,

                x, y,

                time + i,

                ["rose", "cream", "purple"][i % 3]

            );

        }

        /* PÉTALOS */

        D.fallingPetals(g, W, H, time);

    }

    /* ======================================
       COLISIONES
    ====================================== */

    function canMove(x, y) {

        if (

            x < 14 ||

            x > W - 14 ||

            y < 20 ||

            y > H - 18

        ) return false;

        /* EDIFICIOS */

        const solidBuildings = places.filter(place =>

            ["cottage", "puzzle", "ludo", "boutique", "church", "homeshop"]

                .includes(place.id)

        );

        for (const place of solidBuildings) {

            if (

                x > place.x - 5 &&

                x < place.x + place.w + 5 &&

                y > place.y - place.h + 25 &&

                y < place.y + 7

            ) return false;

        }

        /* FUENTE */

        if (

            Math.hypot(

                (x - 320) / 35,

                (y - 279) / 18

            ) < 1

        ) return false;

        /* ESTANQUE */

        if (

            Math.hypot(

                (x - 175) / 47,

                (y - 458) / 27

            ) < 1 && Math.abs(y-452)>7

        ) return false;

        /* CERCAS Y POSTES */
        if (Math.abs(y - 110) < 7 && (x < 239 || x > 400)) return false;
        if (Math.abs(y - 518) < 7 && (x < 286 || x > 360)) return false;
        for (const [px, py] of [[288,185],[352,185],[177,282],[463,282],[270,365],[370,365],[517,365],[557,365],[510,480],[550,480]]) {
            if (Math.abs(x-px)<6 && Math.abs(y-py)<6) return false;
        }
        /* TRONCOS */

        for (const tree of trees) {

            if (

                Math.abs(x - tree.x) < 8 &&

                Math.abs(y - tree.y) < 7

            ) return false;

        }

        return true;

    }

    /* ======================================
       MOVIMIENTO
    ====================================== */

    function movePlayer(player, dx, dy, delta) {

        const speed = 65;

        const length = Math.hypot(dx, dy);

        if (length === 0) {

            player.bunny.moving = false;

            BunnyCharacters.setAction(
                player.bunny,
                "idle"
            );

            return;

        }

        dx /= length;

        dy /= length;

        const nx = player.x + dx * speed * delta;

        const ny = player.y + dy * speed * delta;

        let moved = false;

        if (canMove(nx, player.y)) {

            player.x = nx;

            moved = true;

        }

        if (canMove(player.x, ny)) {

            player.y = ny;

            moved = true;

        }

        if (dx !== 0) {

            player.bunny.direction = dx < 0 ? -1 : 1;

        }

        player.bunny.moving = moved;

        BunnyCharacters.setAction(

            player.bunny,

            moved ? "walk" : "idle"

        );

    }

    /* ======================================
       LUGAR MÁS CERCANO
    ====================================== */

    function nearestPlace() {

        const player = players[selected];

        let nearest = null;

        let distance = 36;

        for (const place of places) {

            const d = Math.hypot(

                player.x - place.entranceX,

                player.y - place.entranceY

            );

            if (d < distance) {

                distance = d;

                nearest = place;

            }

        }

        return nearest;

    }

    /* ======================================
       ACTUALIZAR INTERFAZ
    ====================================== */

    function updateInterface() {

        const info = document.getElementById(

            "village-location"

        );

        const enter = document.getElementById(

            "village-enter"

        );

        const place = nearestPlace();

        if (info) {

            info.textContent = place

                ? place.name

                : "Explorando Villa Rosal";

        }

        if (enter) {

            enter.disabled = !place;

            enter.textContent = place

                ? "Entrar · " + place.name

                : "Acércate a un lugar";

        }

    }

    /* ======================================
       INTERACTUAR
    ====================================== */

    function interact() {

        const place = nearestPlace();

        if (!place) return;

        const message = document.getElementById(

            "village-message"

        );

        if (message) {

            message.textContent =

                place.name + " — " + place.description;

        }

        window.dispatchEvent(

            new CustomEvent("village:enter", {

                detail: {

                    place: place.id,

                    name: place.name,

                    players: players.map(p => p.bunny)

                }

            })

        );

    }

    /* ======================================
       ACTUALIZAR MOVIMIENTOS
    ====================================== */

    function update(delta) {

        const player = players[selected];

        let dx = 0;

        let dy = 0;

        if (

            keys.has("arrowleft") ||

            keys.has("a")

        ) dx--;

        if (

            keys.has("arrowright") ||

            keys.has("d")

        ) dx++;

        if (

            keys.has("arrowup") ||

            keys.has("w")

        ) dy--;

        if (

            keys.has("arrowdown") ||

            keys.has("s")

        ) dy++;

        if (dx !== 0 || dy !== 0) {

            player.target = null;

            movePlayer(player, dx, dy, delta);

        } else if (player.target) {

            const tx = player.target.x - player.x;

            const ty = player.target.y - player.y;

            const distance = Math.hypot(tx, ty);

            if (distance < 3) {

                player.target = null;

                movePlayer(player, 0, 0, delta);

            } else {

                const oldX = player.x;

                const oldY = player.y;

                movePlayer(

                    player,

                    tx,

                    ty,

                    Math.min(delta, distance / 65)

                );

                if (

                    Math.hypot(

                        player.x - oldX,

                        player.y - oldY

                    ) < .01

                ) {

                    player.target = null;

                }

            }

        } else {

            movePlayer(player, 0, 0, delta);

        }

        if (typeof Online !== "undefined") Online.position(player.x, player.y, player.bunny.direction);
        updateInterface();

    }

    /* ======================================
       ANIMACIÓN PRINCIPAL
    ====================================== */

    function loop(timestamp) {

        if (!active) {

            running = false;

            previousTime = null;

            return;

        }

        const time = timestamp / 1000;

        const delta = previousTime === null

            ? 0

            : Math.min(time - previousTime, .05);

        previousTime = time;

        update(delta);

        draw(time);

        requestAnimationFrame(loop);

    }

    /* ======================================
       SELECCIONAR CONEJITO
    ====================================== */

    function selectPlayer(index) {
        if (typeof Online !== "undefined" && Online.seat >= 0 && index !== Online.seat) return;

        if (!players[index]) return;

        players[selected].target = null;

        players[selected].bunny.moving = false;

        BunnyCharacters.setAction(

            players[selected].bunny,

            "idle"

        );

        selected = index;

        document.querySelectorAll(

            "[data-village-player]"

        ).forEach(button => {

            button.classList.toggle(

                "selected",

                Number(button.dataset.villagePlayer)

                    === index

            );

        });

        updateInterface();

    }

    /* ======================================
       CONTROLES
    ====================================== */

    function bindControls() {

        window.addEventListener("keydown", event => {

            if (!active) return;

            const key = event.key.toLowerCase();

            const controls = [

                "arrowup",

                "arrowdown",

                "arrowleft",

                "arrowright",

                "w", "a", "s", "d",

                "e", "1", "2"

            ];

            if (!controls.includes(key)) return;

            event.preventDefault();

            keys.add(key);

            if (key === "1") selectPlayer(typeof Online !== "undefined" && Online.seat >= 0 ? Online.seat : 0);

            if (key === "2") selectPlayer(1);

            if (key === "e" && !event.repeat) {

                interact();

            }

        });

        window.addEventListener("keyup", event => {

            keys.delete(event.key.toLowerCase());

        });

        window.addEventListener("blur", () => {

            keys.clear();

        });

        /* TOCAR EL ESCENARIO */

        g.canvas.addEventListener("pointerdown", event => {

            if (!active) return;

            const rect = g.canvas.getBoundingClientRect();

            const x =

                (event.clientX - rect.left) *

                W / rect.width;

            const y =

                (event.clientY - rect.top) *

                H / rect.height;

            /* TOCAR UN EDIFICIO */

            const place = places.find(p =>

                x >= p.x &&

                x <= p.x + p.w &&

                y >= p.y - p.h &&

                y <= p.y

            );

            players[selected].target = place

                ? {

                    x: place.entranceX,

                    y: place.entranceY

                }

                : { x, y };

        });

        document.querySelectorAll(

            "[data-village-player]"

        ).forEach(button => {

            button.addEventListener("click", () => {

                selectPlayer(

                    Number(button.dataset.villagePlayer)

                );

            });

        });

        document.getElementById("village-enter")

            ?.addEventListener("click", interact);

        /* CONTROLES TÁCTILES */

        document.querySelectorAll(

            "[data-move]"

        ).forEach(button => {

            const key = button.dataset.move;

            button.addEventListener(

                "pointerdown",

                event => {

                    event.preventDefault();

                    button.setPointerCapture(

                        event.pointerId

                    );

                    keys.add(key);

                }

            );

            ["pointerup", "pointercancel", "lostpointercapture"]

                .forEach(type => {

                    button.addEventListener(type, () => {

                        keys.delete(key);

                    });

                });

        });

    }

    /* ======================================
       INICIAR EL PUEBLO
    ====================================== */

    function start(target, bunnies) {

        container = typeof target === "string"

            ? document.getElementById(target)

            : target;

        if (!container) return;

        if (!g) {

            g = PixelEngine.create(W, H, { resolution: 2 });

            g.canvas.classList.add("village-canvas");
            g.canvas.style.width = "100%";
            g.canvas.style.height = "auto";
            g.canvas.style.aspectRatio = `${W} / ${H}`;

            g.mount(container);

            createBackground();

            bunnies.forEach((bunny, index) => {

                const copy = BunnyCharacters.create({

                    name: bunny.name,

                    theme: bunny.theme

                });

                copy.name = bunny.name;

                Object.entries(bunny.appearance)

                    .forEach(([category, value]) => {

                        BunnyCharacters.setAppearance(

                            copy,

                            category,

                            value

                        );

                    });

                players.push({

                    bunny: copy,

                    x: index === 0 ? 290 : 350,

                    y: 350,

                    target: null

                });

            });

            bindControls();

        } else {

            players.forEach((player, index) => {

                player.bunny.name = bunnies[index].name;

                Object.entries(bunnies[index].appearance)

                    .forEach(([category, value]) => {

                        BunnyCharacters.setAppearance(

                            player.bunny,

                            category,

                            value

                        );

                    });

            });

        }

        active = true;

        keys.clear();

        players.forEach(player => {

            player.target = null;

        });

        selectPlayer(typeof Online !== "undefined" && Online.seat >= 0 ? Online.seat : 0);

        if (!running) {

            running = true;

            previousTime = null;

            requestAnimationFrame(loop);

        }

    }

    /* ======================================
       PAUSAR EL PUEBLO
    ====================================== */

    function stop() {

        active = false;

        keys.clear();

    }

    return {

        start,

        stop,

        interact,

        selectPlayer,
        remotePosition(index, pos) { const p=players[index]; if(p){p.x=pos.x;p.y=pos.y;p.bunny.direction=pos.direction;p.target=null;} },
        remoteProfile(index, profile) { const p=players[index]; if(p){p.bunny.name=profile.name;Object.assign(p.bunny.appearance,profile.appearance);} },

        places

    };

})();