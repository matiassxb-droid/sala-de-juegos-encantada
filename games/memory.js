/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   MARIPOSAS
   MEMORY GAME ENGINE
========================================== */

const ButterflyMemory = (() => {

    /* ======================================
       DIFICULTADES
    ====================================== */

    const DIFFICULTIES = {
 expert:{name:"Jardín de cristal",cards:40,pairs:20,columns:8},master:{name:"Jardín infinito",cards:50,pairs:25,columns:10},

        easy: {
            name: "Pequeño jardín",
            cards: 12,
            pairs: 6,
            columns: 4
        },

        medium: {
            name: "Jardín de rosas",
            cards: 20,
            pairs: 10,
            columns: 5
        },

        hard: {
            name: "Jardín encantado",
            cards: 30,
            pairs: 15,
            columns: 6
        }

    };


    /* ======================================
       MODALIDADES
    ====================================== */

    const MODES = {

        cooperative: {
            name: "Juntos para siempre",
            description: "Encuentren todas las parejas juntos."
        },

        competitive: {
            name: "Desafío de mariposas",
            description: "Descubre más parejas que tu compañero."
        }

    };


    /* ======================================
       COLECCIÓN DE CARTAS
    ====================================== */

    const COLLECTION = [
 ...["Corona","Luna","Estrella","Campana","Regalo","Vela","Anillo","Copa","Libro","Sol","Nube","Gema"].map((name,i)=>({id:"new-card-"+i,name,category:"treasure",color:"#c18d9a"})),

        {
            id: "rose-butterfly",
            name: "Mariposa rosa",
            category: "butterfly",
            color: "#c18d9a"
        },

        {
            id: "burgundy-butterfly",
            name: "Mariposa de terciopelo",
            category: "butterfly",
            color: "#591d35"
        },

        {
            id: "ivory-butterfly",
            name: "Mariposa marfil",
            category: "butterfly",
            color: "#f1e3ce"
        },

        {
            id: "golden-butterfly",
            name: "Mariposa dorada",
            category: "butterfly",
            color: "#b49a68"
        },

        {
            id: "rose",
            name: "Rosa inglesa",
            category: "flower",
            color: "#c18d9a"
        },

        {
            id: "lavender",
            name: "Lavanda",
            category: "flower",
            color: "#92809f"
        },

        {
            id: "hydrangea",
            name: "Hortensia antigua",
            category: "flower",
            color: "#a3a4bf"
        },

        {
            id: "tulip",
            name: "Tulipán dulce",
            category: "flower",
            color: "#dfb4bb"
        },

        {
            id: "strawberry",
            name: "Fresa silvestre",
            category: "nature",
            color: "#b65368"
        },

        {
            id: "cherries",
            name: "Cerezas dulces",
            category: "nature",
            color: "#591d35"
        },

        {
            id: "mushroom",
            name: "Hongo del bosque",
            category: "nature",
            color: "#9c6d59"
        },

        {
            id: "leaves",
            name: "Helecho",
            category: "nature",
            color: "#788064"
        },

        {
            id: "bow",
            name: "Lazo de seda",
            category: "treasure",
            color: "#c18d9a"
        },

        {
            id: "key",
            name: "Llave del jardín secreto",
            category: "treasure",
            color: "#b49a68"
        },

        {
            id: "heart",
            name: "Corazón eterno",
            category: "treasure",
            color: "#591d35"
        }

    ];


    /* ======================================
       RECOMPENSAS
    ====================================== */

    const REWARDS = {

        easy: {

            id: "rose-planter",

            name: "Maceta de rosas antiguas",

            description: "Una maceta de rosas para nuestro jardín."

        },

        medium: {

            id: "butterfly-lantern",

            name: "Farol de mariposas",

            description: "Una pequeña lámpara decorada con mariposas."

        },

        hard: {

            id: "enchanted-flower-arch",

            name: "Arco floral encantado",

            description: "Un arco de flores para nuestro jardín secreto."

        }

    };


    /* ======================================
       ESTADO INTERNO
    ====================================== */

    let state = null;

    let pendingTimers = new Set();

    let session = 0;

    const STORAGE_KEY =
        "enchanted-memory-rewards";

    const RECORDS_KEY =
        "enchanted-memory-records";


    /* ======================================
       EVENTOS
    ====================================== */

    function emit(name, detail = {}) {

        document.dispatchEvent(

            new CustomEvent(

                "memory:" + name,

                { detail }

            )

        );

    }


    /* ======================================
       TEMPORIZADORES SEGUROS
    ====================================== */

    function schedule(callback, delay) {

        const currentSession = session;

        const timer = setTimeout(() => {

            pendingTimers.delete(timer);

            if (currentSession !== session) {

                return;

            }

            callback();

        }, delay);

        pendingTimers.add(timer);

        return timer;

    }

    function clearTimers() {

        pendingTimers.forEach(timer => {

            clearTimeout(timer);

        });

        pendingTimers.clear();

    }


    /* ======================================
       MEZCLAR ELEMENTOS
       FISHER-YATES
    ====================================== */

    function shuffle(items) {

        const result = [...items];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(

                Math.random() * (i + 1)

            );

            [result[i], result[j]] =

                [result[j], result[i]];

        }

        return result;

    }


    /* ======================================
       CREAR MAZO DE CARTAS
    ====================================== */

    function createDeck(pairCount) {

        const selected = shuffle(COLLECTION)

            .slice(0, pairCount);

        const deck = [];

        selected.forEach(artwork => {

            for (let copy = 0; copy < 2; copy++) {

                deck.push({

                    id: artwork.id + "-" + copy,

                    artworkId: artwork.id,

                    name: artwork.name,

                    category: artwork.category,

                    color: artwork.color,

                    revealed: false,

                    matched: false,

                    matchedBy: null

                });

            }

        });

        return shuffle(deck);

    }


    /* ======================================
       CREAR JUGADOR
    ====================================== */

    function createPlayer(id, name, theme) {

        return {

            id,

            name,

            theme,

            pairs: 0,

            attempts: 0,

            mistakes: 0,

            streak: 0,

            bestStreak: 0

        };

    }


    /* ======================================
       INICIAR PARTIDA
    ====================================== */

    function start(options = {}) {

        destroy();

        const difficulty =

            DIFFICULTIES[options.difficulty]

                ? options.difficulty

                : "easy";

        const mode =

            MODES[options.mode]

                ? options.mode

                : "cooperative";

        const settings = DIFFICULTIES[difficulty];

        state = {

            difficulty,

            mode,

            cards: createDeck(settings.pairs),

            totalPairs: settings.pairs,

            matchedPairs: 0,

            columns: settings.columns,

            players: [

                createPlayer(

                    "rosie",

                    options.playerOne || "Rosie",

                    "rose"

                ),

                createPlayer(

                    "cherry",

                    options.playerTwo || "Cherry",

                    "burgundy"

                )

            ],

            currentPlayer: 0,

            selectedCards: [],

            phase: "waiting-first",

            attempts: 0,

            mistakes: 0,

            turnNumber: 1,

            startedAt: Date.now(),

            finishedAt: null,

            completed: false,

            winner: null,

            history: []

        };

        emit("started", {

            state: getState()

        });

        return getState();

    }


    /* ======================================
       OBTENER JUGADOR ACTUAL
    ====================================== */

    function getCurrentPlayer() {

        if (!state) return null;

        return {

            ...state.players[state.currentPlayer]

        };

    }


    /* ======================================
       OBTENER CARTA
    ====================================== */

    function getCard(cardId) {

        if (!state) return null;

        const card = state.cards.find(

            item => item.id === cardId

        );

        return card ? { ...card } : null;

    }


    /* ======================================
       COMPROBAR SI SE PUEDE GIRAR
    ====================================== */

    function canFlip(cardId) {

        if (!state || state.completed) {

            return false;

        }

        if (

            state.phase !== "waiting-first" &&

            state.phase !== "waiting-second"

        ) {

            return false;

        }

        const card = state.cards.find(

            item => item.id === cardId

        );

        if (!card) return false;

        if (card.matched || card.revealed) {

            return false;

        }

        return true;

    }


    /* ======================================
       GIRAR CARTA
    ====================================== */

    function flipCard(cardId) {

        if (!canFlip(cardId)) {

            return false;

        }

        const card = state.cards.find(

            item => item.id === cardId

        );

        const player = state.players[

            state.currentPlayer

        ];

        card.revealed = true;

        state.selectedCards.push(card.id);

        if (state.selectedCards.length === 1) {

            state.phase = "waiting-second";

            emit("card-flipped", {

                card: { ...card },

                playerId: player.id,

                selection: 1

            });

            emit("message", {

                text: "Encuentra su pareja.",

                type: "neutral"

            });

            return true;

        }

        /* SEGUNDA CARTA */

        state.phase = "checking";

        state.attempts++;

        player.attempts++;

        emit("card-flipped", {

            card: { ...card },

            playerId: player.id,

            selection: 2

        });

        schedule(checkPair, 650);

        return true;

    }


    /* ======================================
       COMPROBAR PAREJA
    ====================================== */

    function checkPair() {

        if (!state) return;

        if (state.selectedCards.length !== 2) {

            return;

        }

        const first = state.cards.find(

            card => card.id === state.selectedCards[0]

        );

        const second = state.cards.find(

            card => card.id === state.selectedCards[1]

        );

        if (!first || !second) return;

        if (first.artworkId === second.artworkId) {

            matchPair(first, second);

        } else {

            mismatchPair(first, second);

        }

    }


    /* ======================================
       PAREJA CORRECTA
    ====================================== */

    function matchPair(first, second) {

        const player = state.players[

            state.currentPlayer

        ];

        first.matched = true;

        second.matched = true;

        first.matchedBy = player.id;

        second.matchedBy = player.id;

        state.matchedPairs++;

        player.pairs++;

        player.streak++;

        player.bestStreak = Math.max(

            player.bestStreak,

            player.streak

        );

        state.history.push({

            playerId: player.id,

            first: first.id,

            second: second.id,

            matched: true,

            artworkId: first.artworkId

        });

        state.selectedCards = [];

        state.phase = "matched";

        emit("match", {

            playerId: player.id,

            playerName: player.name,

            cards: [first.id, second.id],

            artworkId: first.artworkId,

            artworkName: first.name,

            matchedPairs: state.matchedPairs,

            totalPairs: state.totalPairs,

            streak: player.streak

        });

        emit("message", {

            text:

                "¡Encontraste una pareja de " +

                first.name +

                "! ♡",

            type: "success"

        });

        /* COMPROBAR VICTORIA */

        if (state.matchedPairs === state.totalPairs) {

            schedule(finishGame, 900);

            return;

        }

        /* RACHA DE PAREJAS */

        if (player.streak >= 2) {

            emit("streak", {

                playerId: player.id,

                streak: player.streak

            });

        }

        schedule(() => {

            if (state.mode === "competitive") {

                repeatTurn();

            } else {

                nextTurn();

            }

        }, 700);

    }


    /* ======================================
       PAREJA INCORRECTA
    ====================================== */

    function mismatchPair(first, second) {

        const player = state.players[

            state.currentPlayer

        ];

        state.mistakes++;

        player.mistakes++;

        player.streak = 0;

        state.phase = "mismatch";

        state.history.push({

            playerId: player.id,

            first: first.id,

            second: second.id,

            matched: false

        });

        emit("mismatch", {

            playerId: player.id,

            cards: [first.id, second.id]

        });

        emit("message", {

            text: "No son iguales. ¡Recuerda dónde están!",

            type: "neutral"

        });

        schedule(() => {

            first.revealed = false;

            second.revealed = false;

            state.selectedCards = [];

            emit("cards-hidden", {

                cards: [first.id, second.id]

            });

            nextTurn();

        }, 1000);

    }


    /* ======================================
       REPETIR TURNO
    ====================================== */

    function repeatTurn() {

        if (!state || state.completed) return;

        state.phase = "waiting-first";

        const player = state.players[

            state.currentPlayer

        ];

        emit("turn", {

            playerId: player.id,

            playerName: player.name,

            extra: true,

            turnNumber: state.turnNumber

        });

        emit("message", {

            text:

                "¡Muy bien, " +

                player.name +

                "! Puedes jugar otra vez.",

            type: "success"

        });

    }


    /* ======================================
       SIGUIENTE TURNO
    ====================================== */

    function nextTurn() {

        if (!state || state.completed) return;

        state.currentPlayer =

            (state.currentPlayer + 1) %

            state.players.length;

        state.turnNumber++;

        state.phase = "waiting-first";

        const player = state.players[

            state.currentPlayer

        ];

        emit("turn", {

            playerId: player.id,

            playerName: player.name,

            extra: false,

            turnNumber: state.turnNumber

        });

        emit("message", {

            text:

                "Es el turno de " +

                player.name +

                ".",

            type: "neutral"

        });

    }


    /* ======================================
       TIEMPO TRANSCURRIDO
    ====================================== */

    function getElapsedSeconds() {

        if (!state) return 0;

        const end =

            state.finishedAt || Date.now();

        return Math.max(

            0,

            Math.floor(

                (end - state.startedAt) / 1000

            )

        );

    }


    /* ======================================
       FORMATO DEL TIEMPO
    ====================================== */

    function formatTime(seconds) {

        const minutes = Math.floor(seconds / 60);

        const remaining = seconds % 60;

        return (

            String(minutes).padStart(2, "0") +

            ":" +

            String(remaining).padStart(2, "0")

        );

    }


    /* ======================================
       PRECISIÓN
    ====================================== */

    function getAccuracy() {

        if (!state || state.attempts === 0) {

            return 0;

        }

        return Math.round(

            state.matchedPairs /

            state.attempts * 100

        );

    }


    /* ======================================
       PROGRESO
    ====================================== */

    function getProgress() {

        if (!state) return 0;

        return Math.round(

            state.matchedPairs /

            state.totalPairs * 100

        );

    }


    /* ======================================
       LEER ALMACENAMIENTO LOCAL
    ====================================== */

    function readStorage(key, fallback) {

        try {

            const value = localStorage.getItem(key);

            return value

                ? JSON.parse(value)

                : fallback;

        } catch (error) {

            return fallback;

        }

    }


    /* ======================================
       GUARDAR DATOS LOCALES
    ====================================== */

    function writeStorage(key, value) {

        try {

            localStorage.setItem(

                key,

                JSON.stringify(value)

            );

            return true;

        } catch (error) {

            return false;

        }

    }


    /* ======================================
       RECOMPENSAS DESBLOQUEADAS
    ====================================== */

    function getUnlockedRewards() {

        const rewards = readStorage(

            STORAGE_KEY,

            []

        );

        return Array.isArray(rewards)

            ? rewards

            : [];

    }


    /* ======================================
       DESBLOQUEAR RECOMPENSA
    ====================================== */

    function unlockReward(difficulty) {

        const reward = REWARDS[difficulty];

        if (!reward) return null;

        const unlocked = getUnlockedRewards();

        if (unlocked.includes(reward.id)) {

            return {

                ...reward,

                newReward: false,

                saved: true

            };

        }

        unlocked.push(reward.id);

        const saved = writeStorage(

            STORAGE_KEY,

            unlocked

        );

        return {

            ...reward,

            newReward: true,

            saved

        };

    }


    /* ======================================
       OBTENER RÉCORDS
    ====================================== */

    function getRecords() {

        const records = readStorage(

            RECORDS_KEY,

            {}

        );

        return records &&

            typeof records === "object" &&

            !Array.isArray(records)

                ? records

                : {};

    }


    /* ======================================
       GUARDAR RÉCORD
    ====================================== */

    function saveRecord(result) {

        const records = getRecords();

        const key =

            result.difficulty +

            "-" +

            result.mode;

        const previous = records[key];

        const isNewRecord =

            !previous ||

            result.attempts < previous.attempts ||

            (

                result.attempts === previous.attempts &&

                result.seconds < previous.seconds

            );

        if (isNewRecord) {

            records[key] = {

                attempts: result.attempts,

                seconds: result.seconds,

                accuracy: result.accuracy,

                date: new Date().toISOString()

            };

            return writeStorage(

                RECORDS_KEY,

                records

            );

        }

        return false;

    }


    /* ======================================
       DETERMINAR GANADOR
    ====================================== */

    function determineWinner() {

        if (state.mode === "cooperative") {

            return "together";

        }

        const first = state.players[0];

        const second = state.players[1];

        if (first.pairs > second.pairs) {

            return first.id;

        }

        if (second.pairs > first.pairs) {

            return second.id;

        }

        return "draw";

    }


    /* ======================================
       FINALIZAR PARTIDA
    ====================================== */

    function finishGame() {

        if (!state || state.completed) return;

        state.completed = true;

        state.phase = "finished";

        state.finishedAt = Date.now();

        state.winner = determineWinner();

        let winnerName = "";

        if (state.winner === "together") {

            winnerName =

                state.players[0].name +

                " & " +

                state.players[1].name;

        } else if (state.winner === "draw") {

            winnerName = "¡Empate!";

        } else {

            const winner = state.players.find(

                player => player.id === state.winner

            );

            winnerName = winner.name;

        }

        const result = {

            difficulty: state.difficulty,

            mode: state.mode,

            winner: state.winner,

            winnerName,

            pairs: state.totalPairs,

            attempts: state.attempts,

            mistakes: state.mistakes,

            accuracy: getAccuracy(),

            seconds: getElapsedSeconds(),

            time: formatTime(getElapsedSeconds()),

            players: state.players.map(player => ({

                ...player

            })),

            reward: unlockReward(state.difficulty)

        };

        result.newRecord = saveRecord(result);

        emit("finished", {

            ...result,

            state: getState()

        });

    }


    /* ======================================
       OBTENER ESTADO COMPLETO
    ====================================== */

    function getState() {

        if (!state) return null;

        return JSON.parse(

            JSON.stringify(state)

        );

    }


    /* ======================================
       OBTENER COLECCIÓN
    ====================================== */

    function getCollection() {

        return COLLECTION.map(artwork => ({

            ...artwork

        }));

    }


    /* ======================================
       OBTENER ILUSTRACIÓN
    ====================================== */

    function getArtwork(artworkId) {

        const artwork = COLLECTION.find(

            item => item.id === artworkId

        );

        return artwork

            ? { ...artwork }

            : null;

    }


    /* ======================================
       REINICIAR PARTIDA
    ====================================== */

    function restart() {

        if (!state) {

            return start();

        }

        const options = {

            difficulty: state.difficulty,

            mode: state.mode,

            playerOne: state.players[0].name,

            playerTwo: state.players[1].name

        };

        return start(options);

    }


    /* ======================================
       CERRAR PARTIDA
    ====================================== */

    function destroy() {

        session++;

        clearTimers();

        state = null;

    }


    /* ======================================
       API PÚBLICA
    ====================================== */

    return {

        DIFFICULTIES,

        MODES,

        REWARDS,

        start,

        restart,

        destroy,

        flipCard,

        canFlip,

        getCard,

        getState,

        getCurrentPlayer,

        getElapsedSeconds,

        formatTime,

        getAccuracy,

        getProgress,

        getCollection,

        getArtwork,

        getUnlockedRewards,

        getRecords

    };

})();