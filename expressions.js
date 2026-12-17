/* ==============================================
   LA SALA DE JUEGOS ENCANTADA
   BUNNY EXPRESSION SYSTEM
============================================== */

const BunnyExpressions = (() => {

    const timers = new WeakMap();

    /* ==========================================
       CATÁLOGO DE EMOCIONES
    ========================================== */

    const emotions = {

        neutral: {
            name: "Normal",
            action: "idle",
            duration: 0,
            message: "Disfrutando del momento."
        },

        happy: {
            name: "Feliz",
            action: "idle",
            duration: 4000,
            message: "¡Qué bonito!"
        },

        love: {
            name: "Enamorado",
            action: "idle",
            duration: 5000,
            message: "Me encanta estar contigo."
        },

        sad: {
            name: "Triste",
            action: "idle",
            duration: 5000,
            message: "Necesito un abracito."
        },

        angry: {
            name: "Enojado",
            action: "idle",
            duration: 3000,
            message: "¡Eso no vale!"
        },

        surprised: {
            name: "Sorprendido",
            action: "idle",
            duration: 2500,
            message: "¡Oh! ¿Qué es eso?"
        },

        sleeping: {
            name: "Dormido",
            action: "idle",
            duration: 0,
            message: "Soñando cosas bonitas..."
        },

        thinking: {
            name: "Pensativo",
            action: "idle",
            duration: 0,
            message: "Mmm... ¿qué debería hacer?"
        },

        shy: {
            name: "Tímido",
            action: "idle",
            duration: 4000,
            message: "Me haces sonrojar."
        },

        excited: {
            name: "Emocionado",
            action: "jump",
            duration: 5000,
            message: "¡Lo conseguimos!"
        }

    };

    /* ==========================================
       EVENTOS DEL VIDEOJUEGO
    ========================================== */

    const reactions = {

        victory: "excited",

        defeat: "sad",

        point: "happy",

        capture: "angry",

        discovery: "surprised",

        turn: "thinking",

        turnEnd: "neutral",

        affection: "love",

        compliment: "shy",

        gift: "surprised",

        reward: "excited",

        puzzlePiece: "happy",

        memoryPair: "happy",

        memoryMistake: "thinking",

        rest: "sleeping",

        wakeUp: "neutral"

    };

    /* ==========================================
       CANCELAR EMOCIÓN TEMPORAL
    ========================================== */

    function cancelTimer(bunny) {

        if (timers.has(bunny)) {

            clearTimeout(timers.get(bunny));

            timers.delete(bunny);

        }

    }

    /* ==========================================
       ACTUALIZAR MENSAJE
    ========================================== */

    function updateMessage(bunny, message) {

        bunny.message = message;

        document.dispatchEvent(

            new CustomEvent("bunny:message", {

                detail: {

                    bunny: bunny,

                    message: message

                }

            })

        );

    }

    /* ==========================================
       CAMBIAR EMOCIÓN
    ========================================== */

    function set(bunny, emotion, duration) {

        if (!bunny) return false;

        if (!Object.hasOwn(emotions, emotion)) {

            emotion = "neutral";

        }

        cancelTimer(bunny);

        const data = emotions[emotion];

        BunnyCharacters.setExpression(

            bunny,
            emotion

        );

        BunnyCharacters.setAction(

            bunny,
            data.action

        );

        updateMessage(

            bunny,
            data.message

        );

        document.dispatchEvent(

            new CustomEvent("bunny:expression", {

                detail: {

                    bunny: bunny,

                    expression: emotion,

                    name: data.name

                }

            })

        );

        const finalDuration =

            duration === undefined

                ? data.duration

                : duration;

        // Volver a la expresión normal

        if (finalDuration > 0) {

            const timer = setTimeout(() => {

                timers.delete(bunny);

                set(bunny, "neutral");

            }, finalDuration);

            timers.set(bunny, timer);

        }

        return true;

    }

    /* ==========================================
       REACCIONAR A UN EVENTO
    ========================================== */

    function react(bunny, event) {

        const emotion =

            Object.hasOwn(reactions, event)

                ? reactions[event]

                : "neutral";

        set(bunny, emotion);

    }

    /* ==========================================
       FELICIDAD
    ========================================== */

    function happy(bunny) {

        set(bunny, "happy");

    }

    /* ==========================================
       TRISTEZA
    ========================================== */

    function sad(bunny) {

        set(bunny, "sad");

    }

    /* ==========================================
       SORPRESA
    ========================================== */

    function surprise(bunny) {

        set(bunny, "surprised");

    }

    /* ==========================================
       DORMIR
    ========================================== */

    function sleep(bunny) {

        set(bunny, "sleeping", 0);

    }

    /* ==========================================
       DESPERTAR
    ========================================== */

    function wake(bunny) {

        set(bunny, "neutral");

    }

    /* ==========================================
       DAR CARIÑO
    ========================================== */

    function affection(bunnyA, bunnyB) {

        if (!bunnyA || !bunnyB) return;

        set(bunnyA, "love", 6000);

        set(bunnyB, "love", 6000);

        updateMessage(

            bunnyA,
            "Eres mi lugar favorito."

        );

        updateMessage(

            bunnyB,
            "Siempre juntitos."

        );

        document.dispatchEvent(

            new CustomEvent("bunny:affection", {

                detail: {

                    first: bunnyA,

                    second: bunnyB

                }

            })

        );

    }

    /* ==========================================
       ABRAZAR
    ========================================== */

    function hug(bunnyA, bunnyB) {

        if (!bunnyA || !bunnyB) return;

        set(bunnyA, "happy", 5000);

        set(bunnyB, "love", 5000);

        updateMessage(

            bunnyA,
            "Ven aquí, pequeñito."

        );

        updateMessage(

            bunnyB,
            "Aquí estoy feliz."

        );

        document.dispatchEvent(

            new CustomEvent("bunny:hug", {

                detail: {

                    first: bunnyA,

                    second: bunnyB

                }

            })

        );

    }

    /* ==========================================
       CONSOLAR AL OTRO CONEJITO
    ========================================== */

    function comfort(bunnyA, bunnyB) {

        if (!bunnyA || !bunnyB) return;

        set(bunnyA, "love", 5000);

        set(bunnyB, "shy", 5000);

        updateMessage(

            bunnyA,
            "No pasa nada, estoy contigo."

        );

        updateMessage(

            bunnyB,
            "Gracias por quedarte."

        );

    }

    /* ==========================================
       REGALAR ALGO
    ========================================== */

    function gift(bunnyA, bunnyB) {

        if (!bunnyA || !bunnyB) return;

        set(bunnyA, "happy", 5000);

        set(bunnyB, "surprised", 2500);

        updateMessage(

            bunnyA,
            "Tengo algo especial para ti."

        );

        updateMessage(

            bunnyB,
            "¿Para mí?"

        );

        document.dispatchEvent(

            new CustomEvent("bunny:gift", {

                detail: {

                    first: bunnyA,

                    second: bunnyB

                }

            })

        );

    }

    /* ==========================================
       CELEBRACIÓN COMPARTIDA
    ========================================== */

    function celebrate(bunnyA, bunnyB) {

        if (!bunnyA || !bunnyB) return;

        set(bunnyA, "excited", 6000);

        set(bunnyB, "excited", 6000);

        updateMessage(

            bunnyA,
            "¡Lo hicimos!"

        );

        updateMessage(

            bunnyB,
            "¡Somos el mejor equipo!"

        );

    }

    /* ==========================================
       RESULTADO COMPETITIVO
    ========================================== */

    function gameResult(winner, loser) {

        if (!winner || !loser) return;

        set(winner, "excited", 6000);

        set(loser, "sad", 5000);

        updateMessage(

            winner,
            "¡Gané!"

        );

        updateMessage(

            loser,
            "La próxima vez lo conseguiré."

        );

    }

    /* ==========================================
       JUGAR JUNTOS
    ========================================== */

    function playTogether(bunnyA, bunnyB) {

        if (!bunnyA || !bunnyB) return;

        set(bunnyA, "excited", 5000);

        set(bunnyB, "excited", 5000);

        updateMessage(

            bunnyA,
            "¿Jugamos?"

        );

        updateMessage(

            bunnyB,
            "¡Vamos!"

        );

    }

    /* ==========================================
       EMOCIÓN ALEATORIA
    ========================================== */

    function randomEmotion(bunny) {

        const available = [

            "happy",
            "shy",
            "thinking",
            "surprised",
            "love"

        ];

        const index = Math.floor(

            Math.random() * available.length

        );

        set(

            bunny,
            available[index],
            4000

        );

    }

    /* ==========================================
       OBTENER INFORMACIÓN DE UNA EMOCIÓN
    ========================================== */

    function getEmotion(name) {

        return Object.hasOwn(emotions, name)

            ? emotions[name]

            : emotions.neutral;

    }

    /* ==========================================
       RESTABLECER PERSONAJE
    ========================================== */

    function reset(bunny) {

        set(bunny, "neutral");

    }

    /* ==========================================
       FUNCIONES PÚBLICAS
    ========================================== */

    return {

        emotions,
        reactions,

        set,
        react,
        reset,

        happy,
        sad,
        surprise,

        sleep,
        wake,

        affection,
        hug,
        comfort,
        gift,

        celebrate,
        gameResult,
        playTogether,

        randomEmotion,
        getEmotion

    };

})();