/* =========================================
   LA SALA DE JUEGOS ENCANTADA
   MAGICAL ANIMATIONS
========================================= */

const RoyalMagic = (() => {

    const colors = [
        "#ffffff",
        "#ffd6e8",
        "#f5b8d0",
        "#e85b96",
        "#800020",
        "#d8ae78"
    ];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =====================================
       FUNCIONES AUXILIARES
    ===================================== */

    function random(min, max) {

        return Math.random() * (max - min) + min;

    }

    function randomColor() {

        return colors[
            Math.floor(Math.random() * colors.length)
        ];

    }

    /* =====================================
       ESTILOS DE ANIMACIONES ADICIONALES
    ===================================== */

    function addStyles() {

        const style = document.createElement("style");

        style.textContent = `

            .floating-butterfly svg {

                width: 100%;
                height: 100%;

                filter: drop-shadow(
                    0 0 5px #ff9ac8
                );

            }

            .floating-butterfly .butterfly-wings {

                transform-box: fill-box;
                transform-origin: center;

                animation:
                    royalWingFlap .8s
                    ease-in-out infinite;

            }

            @keyframes royalWingFlap {

                0%, 100% {
                    transform: scaleX(1);
                }

                50% {
                    transform: scaleX(.3);
                }

            }

            .magic-particle {

                position: fixed;

                z-index: 9999;

                pointer-events: none;

                animation:
                    magicParticleFly
                    1s ease-out forwards;

            }

            @keyframes magicParticleFly {

                0% {

                    opacity: 1;

                    transform:
                        translate(-50%, -50%)
                        scale(.4);

                }

                35% {

                    opacity: 1;

                }

                100% {

                    opacity: 0;

                    transform:
                        translate(
                            var(--move-x),
                            var(--move-y)
                        )
                        rotate(var(--rotation))
                        scale(.15);

                }

            }

            .cursor-star {

                position: fixed;

                z-index: 9998;

                pointer-events: none;

                animation:
                    cursorStarFade
                    .8s ease-out forwards;

            }

            @keyframes cursorStarFade {

                from {

                    opacity: .9;

                    transform:
                        translate(-50%, -50%)
                        scale(1);

                }

                to {

                    opacity: 0;

                    transform:
                        translate(-50%, 20px)
                        rotate(90deg)
                        scale(.1);

                }

            }

            .hero.curtains-open::before {

                animation:
                    leftCurtainOpen
                    1.8s ease-in-out forwards;

            }

            .hero.curtains-open::after {

                animation:
                    rightCurtainOpen
                    1.8s ease-in-out forwards;

            }

            @keyframes leftCurtainOpen {

                from {
                    transform: translateX(0);
                }

                to {
                    transform: translateX(-85%);
                }

            }

            @keyframes rightCurtainOpen {

                from {
                    transform: translateX(0);
                }

                to {
                    transform: translateX(85%);
                }

            }

            .royal-glow {

                animation:
                    royalGlow
                    1s ease-in-out;

            }

            @keyframes royalGlow {

                0%, 100% {

                    filter: brightness(1);

                }

                50% {

                    filter:
                        brightness(1.3)
                        drop-shadow(
                            0 0 18px #ff8ac5
                        );

                }

            }

            .royal-shake {

                animation:
                    royalShake
                    .35s ease-in-out;

            }

            @keyframes royalShake {

                0%, 100% {
                    transform: translateX(0);
                }

                25% {
                    transform: translateX(-5px);
                }

                75% {
                    transform: translateX(5px);
                }

            }

            .royal-pop {

                animation:
                    royalPop
                    .45s ease;

            }

            @keyframes royalPop {

                0%, 100% {
                    transform: scale(1);
                }

                50% {
                    transform: scale(1.12);
                }

            }

            .celebration-heart {

                position: fixed;

                pointer-events: none;

                z-index: 9999;

                animation:
                    celebrationHeart
                    3s ease-out forwards;

            }

            @keyframes celebrationHeart {

                0% {

                    opacity: 0;

                    transform:
                        translateY(0)
                        scale(.4);

                }

                20% {

                    opacity: 1;

                }

                100% {

                    opacity: 0;

                    transform:
                        translateY(-250px)
                        rotate(25deg)
                        scale(1.3);

                }

            }

            @media (prefers-reduced-motion: reduce) {

                .magic-particle,
                .cursor-star,
                .celebration-heart {

                    display: none;

                }

            }

        `;

        document.head.appendChild(style);

    }

    /* =====================================
       PURPURINA Y ESTRELLAS
    ===================================== */

    function createSparkles() {

        const container =
            document.getElementById("sparkles");

        if (!container || reducedMotion) return;

        container.innerHTML = "";

        const amount =
            window.innerWidth < 600 ? 25 : 65;

        for (let i = 0; i < amount; i++) {

            const sparkle =
                document.createElement("span");

            sparkle.className = "sparkle";

            const size = random(3, 12);

            sparkle.style.left =
                random(0, 100) + "%";

            sparkle.style.top =
                random(0, 100) + "%";

            sparkle.style.width =
                size + "px";

            sparkle.style.height =
                size + "px";

            sparkle.style.background =
                randomColor();

            sparkle.style.animationDelay =
                random(-5, 0) + "s";

            sparkle.style.animationDuration =
                random(2, 5) + "s";

            container.appendChild(sparkle);

        }

    }

    /* =====================================
       MARIPOSAS VOLADORAS
    ===================================== */

    function createButterflies() {

        const container =
            document.getElementById("butterflies");

        if (!container || reducedMotion) return;

        container.innerHTML = "";

        const butterflyColors = [

            "#e879b1",
            "#f7b6d6",
            "#cf528e",
            "#ffc6e6",
            "#a83d71"

        ];

        const amount =
            window.innerWidth < 600 ? 3 : 7;

        for (let i = 0; i < amount; i++) {

            const butterfly =
                document.createElement("div");

            butterfly.className =
                "floating-butterfly";

            butterfly.innerHTML =
                RoyalArt.butterfly(
                    butterflyColors[
                        i % butterflyColors.length
                    ]
                );

            const size = random(30, 65);

            butterfly.style.width =
                size + "px";

            butterfly.style.height =
                size + "px";

            butterfly.style.left =
                random(3, 85) + "%";

            butterfly.style.top =
                random(5, 85) + "%";

            butterfly.style.animationDelay =
                random(-15, 0) + "s";

            butterfly.style.animationDuration =
                random(9, 18) + "s";

            container.appendChild(butterfly);

        }

    }

    /* =====================================
       LLUVIA DE PÉTALOS
    ===================================== */

    function createPetals() {

        const container =
            document.getElementById("petals");

        if (!container || reducedMotion) return;

        container.innerHTML = "";

        const amount =
            window.innerWidth < 600 ? 7 : 18;

        for (let i = 0; i < amount; i++) {

            const petal =
                document.createElement("span");

            petal.className = "petal";

            petal.style.left =
                random(0, 100) + "%";

            petal.style.top = "0";

            petal.style.opacity =
                random(.25, .65);

            petal.style.width =
                random(7, 16) + "px";

            petal.style.height =
                random(12, 23) + "px";

            petal.style.animationDuration =
                random(10, 22) + "s";

            petal.style.animationDelay =
                random(-20, 0) + "s";

            container.appendChild(petal);

        }

    }

    /* =====================================
       EXPLOSIÓN DE MAGIA
    ===================================== */

    function burst(
        x,
        y,
        amount = 14,
        type = "mixed"
    ) {

        if (reducedMotion) return;

        for (let i = 0; i < amount; i++) {

            const particle =
                document.createElement("div");

            particle.className =
                "magic-particle";

            const size = random(10, 25);

            const angle = random(
                0,
                Math.PI * 2
            );

            const distance = random(35, 120);

            particle.style.left = x + "px";
            particle.style.top = y + "px";

            particle.style.width =
                size + "px";

            particle.style.height =
                size + "px";

            particle.style.setProperty(

                "--move-x",

                Math.cos(angle) *
                distance + "px"

            );

            particle.style.setProperty(

                "--move-y",

                Math.sin(angle) *
                distance + "px"

            );

            particle.style.setProperty(

                "--rotation",

                random(-180, 180) + "deg"

            );

            const isHeart =

                type === "heart" ||

                (
                    type === "mixed" &&
                    i % 3 === 0
                );

            if (isHeart) {

                particle.innerHTML =
                    RoyalArt.svg(

                        RoyalArt.heart(
                            25,
                            30,
                            .9,
                            randomColor()
                        ),

                        "0 0 50 50"

                    );

            } else {

                particle.innerHTML =
                    RoyalArt.svg(

                        RoyalArt.star(
                            25,
                            25,
                            20,
                            randomColor()
                        ),

                        "0 0 50 50"

                    );

            }

            document.body.appendChild(particle);

            setTimeout(() => {

                particle.remove();

            }, 1100);

        }

    }

    /* =====================================
       MAGIA SOBRE UN ELEMENTO
    ===================================== */

    function burstAt(
        element,
        amount = 15,
        type = "mixed"
    ) {

        if (!element) return;

        const rect =
            element.getBoundingClientRect();

        burst(

            rect.left + rect.width / 2,

            rect.top + rect.height / 2,

            amount,

            type

        );

    }

    /* =====================================
       ESTELA MÁGICA DEL CURSOR
    ===================================== */

    function cursorTrail() {

        if (reducedMotion) return;

        if (!window.matchMedia(
            "(pointer: fine)"
        ).matches) return;

        let lastTime = 0;

        document.addEventListener(
            "pointermove",
            event => {

                const now = performance.now();

                if (now - lastTime < 100) return;

                lastTime = now;

                const sparkle =
                    document.createElement("div");

                sparkle.className =
                    "cursor-star";

                const size = random(6, 13);

                sparkle.style.width =
                    size + "px";

                sparkle.style.height =
                    size + "px";

                sparkle.style.left =
                    event.clientX + "px";

                sparkle.style.top =
                    event.clientY + "px";

                sparkle.innerHTML =
                    RoyalArt.svg(

                        RoyalArt.star(
                            15,
                            15,
                            12,
                            randomColor()
                        ),

                        "0 0 30 30"

                    );

                document.body.appendChild(
                    sparkle
                );

                setTimeout(() => {

                    sparkle.remove();

                }, 850);

            }

        );

    }

    /* =====================================
       EFECTO AL PRESIONAR BOTONES
    ===================================== */

    function buttonMagic() {

        document.addEventListener(
            "click",
            event => {

                const button =
                    event.target.closest("button");

                if (!button || button.disabled) {
                    return;
                }

                // Evitamos demasiadas partículas
                // durante los juegos.

                if (
                    button.closest("#memory-board") ||
                    button.closest("#puzzle-board") ||
                    button.closest("#puzzle-pieces") ||
                    button.closest("#ludo-board")
                ) {
                    return;
                }

                burstAt(button, 10, "mixed");

            }

        );

    }

    /* =====================================
       ABRIR LAS CORTINAS DEL PALACIO
    ===================================== */

    function openCurtains() {

        const hero =
            document.querySelector(".hero");

        if (!hero) return;

        hero.classList.add("curtains-open");

        const title =
            hero.querySelector("h2");

        setTimeout(() => {

            burstAt(title, 35, "mixed");

        }, 650);

    }

    /* =====================================
       ANIMACIONES DE LOS JUEGOS
    ===================================== */

    function animate(
        element,
        className,
        duration
    ) {

        if (!element || reducedMotion) return;

        element.classList.remove(className);

        void element.offsetWidth;

        element.classList.add(className);

        setTimeout(() => {

            element.classList.remove(className);

        }, duration);

    }

    function glow(element) {

        animate(
            element,
            "royal-glow",
            1000
        );

    }

    function shake(element) {

        animate(
            element,
            "royal-shake",
            350
        );

    }

    function pop(element) {

        animate(
            element,
            "royal-pop",
            450
        );

    }

    /* =====================================
       CONFETI DE CELEBRACIÓN
    ===================================== */

    function confetti(amount = 90) {

        if (reducedMotion) return;

        for (let i = 0; i < amount; i++) {

            const piece =
                document.createElement("div");

            piece.className = "confetti";

            piece.style.left =
                random(0, 100) + "vw";

            piece.style.top = "-20px";

            piece.style.width =
                random(5, 12) + "px";

            piece.style.height =
                random(8, 18) + "px";

            piece.style.background =
                randomColor();

            piece.style.borderRadius =
                i % 2 === 0 ? "50%" : "2px";

            piece.style.animationDuration =
                random(2, 4) + "s";

            piece.style.animationDelay =
                random(0, .7) + "s";

            document.body.appendChild(piece);

            setTimeout(() => {

                piece.remove();

            }, 5000);

        }

    }

    /* =====================================
       CORAZONES DE CELEBRACIÓN
    ===================================== */

    function floatingHearts(amount = 20) {

        if (reducedMotion) return;

        for (let i = 0; i < amount; i++) {

            const heart =
                document.createElement("div");

            heart.className =
                "celebration-heart";

            const size = random(20, 60);

            heart.style.width =
                size + "px";

            heart.style.height =
                size + "px";

            heart.style.left =
                random(5, 90) + "vw";

            heart.style.top =
                random(55, 95) + "vh";

            heart.style.animationDelay =
                random(0, 1) + "s";

            heart.innerHTML =
                RoyalArt.svg(

                    RoyalArt.heart(
                        50,
                        55,
                        2,
                        randomColor()
                    ),

                    "0 0 100 100"

                );

            document.body.appendChild(heart);

            setTimeout(() => {

                heart.remove();

            }, 4200);

        }

    }

    /* =====================================
       CELEBRACIÓN REAL COMPLETA
    ===================================== */

    function celebrate() {

        confetti(100);

        floatingHearts(25);

        burst(

            window.innerWidth / 2,

            window.innerHeight / 2,

            35,

            "mixed"

        );

    }

    /* =====================================
       INICIAR ANIMACIONES
    ===================================== */

    function init() {

        addStyles();

        createSparkles();

        createButterflies();

        createPetals();

        cursorTrail();

        buttonMagic();

        const enterButton =
            document.getElementById(
                "enter-palace"
            );

        if (enterButton) {

            enterButton.addEventListener(
                "click",
                openCurtains
            );

        }

    }

    /* =====================================
       FUNCIONES PARA LOS OTROS ARCHIVOS
    ===================================== */

    return {

        init,

        burst,

        burstAt,

        glow,

        shake,

        pop,

        confetti,

        floatingHearts,

        celebrate,

        openCurtains

    };

})();

/* INICIAR LA MAGIA AL CARGAR LA PÁGINA */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        RoyalMagic.init();

    }
);