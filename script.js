/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   MAIN CONTROLLER

   THE GALERÍA REAL
   THE PASTELERÍA
   MARIPOSAS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       PERSONAJES
    ====================================== */

    const characters = {
        rosie: BunnyCharacters.roseBunny,
        cherry: BunnyCharacters.burgundyBunny
    };

    const defaultNames = {
        rosie: "Rosie",
        cherry: "Cherry"
    };

    characters.cherry.direction = -1;

    let currentScreen = "wardrobe";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ======================================
       PANTALLAS
    ====================================== */

    const screens = {

        wardrobe: document.getElementById("wardrobe-screen"),

        village: document.getElementById("village-screen"),

        gallery: document.getElementById("gallery-screen"),

        bakery: document.getElementById("bakery-screen"),

        butterfly: document.getElementById("butterfly-screen"),
        shared: document.getElementById("shared-screen")

    };


    /* ======================================
       CATEGORÍAS
    ====================================== */

    const categories = [

        { key: "fur", label: "Pelaje" },

        { key: "bow", label: "Moñito" },

        { key: "hat", label: "Sombrero" },

        { key: "accessory", label: "Accesorio" }

    ];

    const reactionTimers = {};

    const messageTimers = {};

    const statusTimers = {};


    /* ======================================
       CAMBIAR PANTALLA
    ====================================== */

    function showScreen(name) {

        if (!screens[name]) return;

        Object.entries(screens).forEach(([key, screen]) => {

            if (screen) {

                screen.hidden = key !== name;

            }

        });

        currentScreen = name;

        if (name !== "village") {

            RosewoodVillage.stop();

        }

        window.scrollTo({

            top: 0,

            behavior: reducedMotion ? "auto" : "smooth"

        });

    }


    /* ======================================
       GLOBITOS TEMPORALES
    ====================================== */

    function showMessage(key, text, duration = 1800) {

        const bubble = document.getElementById(
            key + "-message"
        );

        clearTimeout(messageTimers[key]);

        bubble.textContent = text;

        bubble.classList.add("visible");

        messageTimers[key] = setTimeout(() => {

            bubble.classList.remove("visible");

        }, duration);

    }


    /* ======================================
       REACCIONES
    ====================================== */

    function react(
        key,
        expression,
        message = "",
        duration = 1800
    ) {

        const bunny = characters[key];

        clearTimeout(reactionTimers[key]);

        BunnyCharacters.setExpression(
            bunny,
            expression
        );

        BunnyCharacters.setAction(
            bunny,
            "idle"
        );

        if (message) {

            showMessage(key, message, duration);

        }

        if (reducedMotion) {

            BunnyCharacters.render(bunny, 0);

        }

        reactionTimers[key] = setTimeout(() => {

            BunnyCharacters.setExpression(
                bunny,
                "neutral"
            );

            BunnyCharacters.setAction(
                bunny,
                "idle"
            );

            if (reducedMotion) {

                BunnyCharacters.render(bunny, 0);

            }

        }, duration);

    }


    /* ======================================
       ACTUALIZAR GUARDARROPA
    ====================================== */

    function updateWardrobe(key) {

        const bunny = characters[key];

        categories.forEach(category => {

            const value = document.getElementById(

                key + "-" + category.key + "-value"

            );

            if (!value) return;

            value.textContent =

                BunnyCharacters.getAppearanceName(
                    bunny,
                    category.key
                );

        });

    }


    /* ======================================
       CAMBIAR APARIENCIA
    ====================================== */

    function changeAppearance(
        key,
        category,
        direction
    ) {

        BunnyCharacters.cycleAppearance(
            characters[key],
            category,
            direction
        );

        updateWardrobe(key);

        react(key, "excited", "", 1000);

        document.getElementById(
            key + "-status"
        ).textContent = "";

    }


    /* ======================================
       CREAR SELECTORES
    ====================================== */

    function createWardrobe(key) {

        const container = document.getElementById(
            key + "-wardrobe"
        );

        container.replaceChildren();

        categories.forEach(category => {

            const row = document.createElement("div");

            row.className = "wardrobe-row";

            const label = document.createElement("span");

            label.className = "wardrobe-label";

            label.textContent = category.label;

            const selector = document.createElement("div");

            selector.className = "wardrobe-selector";


            /* FLECHA IZQUIERDA */

            const previous = document.createElement("button");

            previous.type = "button";

            previous.className = "selector-arrow";

            previous.textContent = "‹";

            previous.setAttribute(
                "aria-label",
                category.label + " anterior"
            );

            previous.addEventListener("click", () => {

                changeAppearance(
                    key,
                    category.key,
                    -1
                );

            });


            /* VALOR ACTUAL */

            const value = document.createElement("span");

            value.className = "selector-value";

            value.id =

                key + "-" + category.key + "-value";

            value.setAttribute(
                "aria-live",
                "polite"
            );


            /* FLECHA DERECHA */

            const next = document.createElement("button");

            next.type = "button";

            next.className = "selector-arrow";

            next.textContent = "›";

            next.setAttribute(
                "aria-label",
                category.label + " siguiente"
            );

            next.addEventListener("click", () => {

                changeAppearance(
                    key,
                    category.key,
                    1
                );

            });

            selector.append(
                previous,
                value,
                next
            );

            row.append(
                label,
                selector
            );

            container.appendChild(row);

        });

        updateWardrobe(key);

    }


    /* ======================================
       NOMBRE PERSONALIZADO
    ====================================== */

    function updateName(key) {

        const input = document.getElementById(
            key + "-name"
        );

        const name = input.value.trim().slice(0, 24);

        characters[key].name =

            name || defaultNames[key];

        input.value = characters[key].name;

    }


    /* ======================================
       GUARDAR PERSONAJE
    ====================================== */

    function saveCharacter(key, feedback = true) {

        updateName(key);

        const saved = BunnyCharacters.saveAppearance(
            characters[key],
            key
        );

        const status = document.getElementById(
            key + "-status"
        );

        clearTimeout(statusTimers[key]);

        if (saved) {

            status.textContent =

                "✓ Apariencia guardada";

            if (feedback) {

                react(
                    key,
                    "love",
                    "¡Me encanta!",
                    2200
                );

            }

        } else {

            status.textContent =

                "No se pudo guardar la apariencia.";

        }

        statusTimers[key] = setTimeout(() => {

            status.textContent = "";

        }, 4000);

        return saved;

    }


    /* ======================================
       ACARICIAR CONEJITOS
    ====================================== */

    const affectionMessages = [

        "¡Qué bonito!",

        "♡",

        "¡Más mimitos!",

        "Estoy feliz contigo.",

        "¡Te quiero!",

        "Qué dulce..."

    ];

    function petBunny(key) {

        const message = affectionMessages[

            Math.floor(
                Math.random() * affectionMessages.length
            )

        ];

        react(
            key,
            "love",
            message,
            2200
        );

    }


    /* ======================================
       PREPARAR PERSONAJES
    ====================================== */

    Object.entries(characters).forEach(([key, bunny]) => {

        BunnyCharacters.loadAppearance(
            bunny,
            key
        );

        const input = document.getElementById(
            key + "-name"
        );

        input.value = bunny.name;

        BunnyCharacters.mount(
            bunny,
            key
        );

        BunnyCharacters.render(
            bunny,
            0
        );

        createWardrobe(key);

        document.getElementById(key)

            .addEventListener("click", () => {

                petBunny(key);

            });

        input.addEventListener("blur", () => {

            updateName(key);

        });

        input.addEventListener("input", () => {

            document.getElementById(
                key + "-status"
            ).textContent = "";

        });

        input.addEventListener("keydown", event => {

            if (event.key === "Enter") {

                input.blur();

            }

        });

    });


    /* ======================================
       ANIMACIÓN DEL GUARDARROPA
    ====================================== */

    if (!reducedMotion) {

        function animateWardrobe(timestamp) {

            if (currentScreen === "wardrobe") {

                const time = timestamp / 1000;

                Object.values(characters).forEach(bunny => {

                    BunnyCharacters.render(
                        bunny,
                        time
                    );

                });

            }

            requestAnimationFrame(animateWardrobe);

        }

        requestAnimationFrame(animateWardrobe);

    }


    /* ======================================
       BOTONES DE GUARDADO
    ====================================== */

    document.querySelectorAll("[data-save]")

        .forEach(button => {

            button.addEventListener("click", () => {

                saveCharacter(
                    button.dataset.save
                );

            });

        });


    /* ======================================
       REACCIONES ESPONTÁNEAS
    ====================================== */

    const spontaneousExpressions = [

        "happy",

        "thinking",

        "shy"

    ];

    if (!reducedMotion) {

        setInterval(() => {

            if (currentScreen !== "wardrobe") {

                return;

            }

            const keys = Object.keys(characters);

            const key = keys[

                Math.floor(Math.random() * keys.length)

            ];

            const bunny = characters[key];

            if (bunny.expression !== "neutral") {

                return;

            }

            const expression = spontaneousExpressions[

                Math.floor(

                    Math.random() *

                    spontaneousExpressions.length

                )

            ];

            react(
                key,
                expression,
                "",
                1500
            );

        }, 12000);

    }


    /* ======================================
       ENTRAR AL PUEBLO
    ====================================== */

    function enterVillage() {
        if (typeof Online !== "undefined") Online.updateProfile();

        saveCharacter("rosie", false);

        saveCharacter("cherry", false);

        document.getElementById(
            "village-name-one"
        ).textContent = characters.rosie.name;

        document.getElementById(
            "village-name-two"
        ).textContent = characters.cherry.name;

        document.getElementById(
            "village-message"
        ).textContent = "";

        try {

            showScreen("village");

            RosewoodVillage.start(

                "village-canvas-container",

                [

                    characters.rosie,

                    characters.cherry

                ]

            );

        } catch (error) {

            console.error(
                "Error al iniciar Villa Rosal:",
                error
            );

            showScreen("wardrobe");

            document.getElementById(
                "journey-message"
            ).textContent =

                "No se pudo abrir el pueblo: " + error.message;

        }

    }

    document.getElementById("continue-button")

        .addEventListener("click", enterVillage);


    /* ======================================
       VOLVER AL GUARDARROPA
    ====================================== */

    document.getElementById("back-wardrobe")

        .addEventListener("click", () => {

            RosewoodVillage.stop();

            showScreen("wardrobe");

            Object.entries(characters).forEach(([key, bunny]) => {

                BunnyCharacters.setExpression(
                    bunny,
                    "neutral"
                );

                BunnyCharacters.setAction(
                    bunny,
                    "idle"
                );

                BunnyCharacters.render(bunny, 0);

                updateWardrobe(key);

            });

        });


    /* ======================================
       ABRIR THE GALERÍA REAL
    ====================================== */

    function enterGallery() {

        if (currentScreen !== "village") return;

        const message = document.getElementById(
            "village-message"
        );

        if (

            typeof RoyalGallery === "undefined" ||

            typeof RoyalPuzzle === "undefined" ||

            typeof GalleryIllustrations === "undefined"

        ) {

            message.textContent =

                "La galería todavía no se cargó correctamente.";

            console.error(

                "Falta cargar gallery.js, puzzle.js o illustrations.js."

            );

            return;

        }

        if (

            !screens.gallery ||

            !document.getElementById("gallery-container")

        ) {

            message.textContent =

                "No se encontró la pantalla de la galería.";

            return;

        }

        try {

            showScreen("gallery");

            RoyalGallery.open(

                "gallery-container",

                {

                    onExit: () => {

                        enterVillage();

                    }

                }

            );

        } catch (error) {

            console.error(
                "Error al abrir La Galería Real:",
                error
            );

            try {

                RoyalGallery.close(false);

            } catch (cleanupError) {

                console.error(
                    "Error al cerrar la galería:",
                    cleanupError
                );

            }

            document.getElementById(
                "gallery-container"
            ).replaceChildren();

            enterVillage();

            message.textContent =

                "Error en la galería: " + error.message;

        }

    }


    /* ======================================
       ABRIR THE PASTELERÍA

       SWEET ROYAL LUDO
    ====================================== */

    function enterBakery() {

        if (currentScreen !== "village") return;

        const message = document.getElementById(
            "village-message"
        );


        /* COMPROBAR ARCHIVOS */

        const missingFiles = [];

        if (typeof SweetRoyalLudo === "undefined") {

            missingFiles.push("games/ludo.js");

        }

        if (typeof LudoArt === "undefined") {

            missingFiles.push("ludo-art.js");

        }

        if (typeof VintageBakery === "undefined") {

            missingFiles.push("bakery.js");

        }

        if (missingFiles.length > 0) {

            message.textContent =

                "No se pudo cargar la pastelería. Faltan: " +

                missingFiles.join(", ");

            console.error(
                "Archivos de la pastelería no disponibles:",
                missingFiles
            );

            return;

        }


        /* COMPROBAR PANTALLA */

        const bakeryHost = document.getElementById(
            "bakery-container"
        );

        if (!screens.bakery || !bakeryHost) {

            message.textContent =

                "No se encontró la pantalla de la pastelería.";

            console.error(

                "Falta bakery-screen o bakery-container en index.html."

            );

            return;

        }


        /* ABRIR PASTELERÍA */

        try {

            showScreen("bakery");

            VintageBakery.open(

                "bakery-container",

                {

                    onExit: () => {

                        enterVillage();

                    }

                }

            );

        } catch (error) {

            console.error(
                "Error al abrir La Pastelería Antigua:",
                error
            );


            /* LIMPIAR PARTIDA INCOMPLETA */

            try {

                VintageBakery.close(false);

            } catch (cleanupError) {

                console.error(
                    "Error al cerrar la pastelería:",
                    cleanupError
                );

            }

            bakeryHost.replaceChildren();


            /* REGRESAR AL PUEBLO */

            enterVillage();

            message.textContent =

                "Error en la pastelería: " + error.message;

        }

    }


    /* ======================================
       ABRIR MARIPOSAS

       BOTANICAL MEMORY GAME
    ====================================== */

    function enterButterflyGarden() {

        if (currentScreen !== "village") return;

        const message = document.getElementById(
            "village-message"
        );


        /* COMPROBAR CONTROLADOR DEL JARDÍN */

        if (

            typeof ButterflyGarden === "undefined" ||

            typeof ButterflyGarden.open !== "function"

        ) {

            message.textContent =

                "Jardín de Mariposas todavía no se cargó correctamente.";

            console.error(

                "Revisa butterfly-garden.js y sus dependencias."

            );

            return;

        }


        /* COMPROBAR PANTALLA */

        const butterflyHost = document.getElementById(
            "butterfly-container"
        );

        if (!screens.butterfly || !butterflyHost) {

            message.textContent =

                "No se encontró la pantalla de Jardín de Mariposas.";

            console.error(

                "Falta butterfly-screen o butterfly-container en index.html."

            );

            return;

        }


        /* ABRIR JARDÍN */

        try {

            showScreen("butterfly");

            ButterflyGarden.open(

                "butterfly-container",

                {

                    characters: characters,

                    onExit: () => {

                        enterVillage();

                    }

                }

            );

        } catch (error) {

            console.error(
                "Error al abrir Jardín de Mariposas:",
                error
            );


            /* LIMPIAR JARDÍN */

            try {

                if (typeof ButterflyGarden.close === "function") {

                    ButterflyGarden.close(false);

                }

            } catch (cleanupError) {

                console.error(
                    "Error al cerrar Jardín de Mariposas:",
                    cleanupError
                );

            }

            butterflyHost.replaceChildren();


            /* REGRESAR AL PUEBLO */

            enterVillage();

            message.textContent =

                "Error en Jardín de Mariposas: " + error.message;

        }

    }


    /* ======================================
       INTERACCIONES CON LOS EDIFICIOS
    ====================================== */

    const destinations = {

        cottage: {

            name: "Casita del Rosal",

            message:

                "Aquí construiremos nuestra pequeña casita compartida."

        },

        ludo: {

            name: "La Pastelería Antigua",

            message:

                "Una dulce competencia nos espera dentro de la pastelería."

        },

        puzzle: {

            name: "La Galería Real",

            message:

                "Aquí resolveremos hermosos rompecabezas juntos."

        },

        memory: {

            name: "Jardín de Mariposas",

            message:

                "Encuentra las parejas de mariposas en nuestro jardín."

        },

        boutique: {

            name: "La Pequeña Boutique",

            message:

                "Aquí encontraremos nuevos accesorios y pequeños tesoros."

        },

        garden: {

            name: "El Jardín Secreto",

            message:

                "Un jardín que podremos decorar y cuidar entre los dos."

        },

        fountain: {

            name: "La Fuente de los Deseos",

            message:

                "Aquí recibiremos las recompensas de nuestras aventuras."

        }

    };


    /* ======================================
       ENTRAR A LOS EDIFICIOS
    ====================================== */

    window.addEventListener("village:enter", event => {

        if (currentScreen !== "village") return;

        const place = event.detail?.place;
        if (typeof Online !== "undefined" && Online.seat >= 0 && ["puzzle","memory","ludo","garden","cottage"].includes(place)) { Online.open(place).catch(e => {document.getElementById("village-message").textContent=e.message;}); return; }

        const destination = destinations[place];

        if (!destination) return;


        /* THE GALERÍA REAL */

        if (place === "puzzle") {

            enterGallery();

            return;

        }


        /* THE PASTELERÍA */

        if (place === "ludo") {

            enterBakery();

            return;

        }


        /* MARIPOSAS */

        if (place === "memory") {

            enterButterflyGarden();

            return;

        }


        if (["church","homeshop"].includes(place)) { showScreen("shared"); VillageV5.open(place,characters,enterVillage); return; }
        if (["cottage","garden","boutique","fountain"].includes(place)) {
            try { showScreen("shared"); SharedPlaces.open(place, characters, enterVillage); }
            catch(error) { SharedPlaces.close(); enterVillage(); document.getElementById("village-message").textContent = error.message; }
            return;
        }
        /* RESTO DE LOS EDIFICIOS */

        document.getElementById(

            "village-message"

        ).textContent =

            destination.name +

            " — " +

            destination.message +

            " Próximamente.";

    });


    /* ======================================
       INICIO DEL JUEGO
    ====================================== */

    showScreen("wardrobe");

    console.log(

        "La Sala de Juegos Encantada — Villa Rosal ready."

    );

    console.log(

        "La Galería Real:",

        typeof RoyalGallery !== "undefined"

            ? "Loaded"

            : "Not loaded"

    );

    console.log(

        "Ludo Real de Pastelitos:",

        typeof SweetRoyalLudo !== "undefined"

            ? "Loaded"

            : "Not loaded"

    );

    console.log(

        "La Pastelería Antigua:",

        typeof VintageBakery !== "undefined"

            ? "Loaded"

            : "Not loaded"

    );

    console.log(

        "Jardín de Mariposas:",

        typeof ButterflyGarden !== "undefined"

            ? "Loaded"

            : "Not loaded"

    );

});