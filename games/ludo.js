/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   SWEET ROYAL LUDO
   GAME ENGINE
========================================== */

const SweetRoyalLudo = (() => {

    /* ======================================
       CONFIGURACIÓN
    ====================================== */

    const TRACK_LENGTH = 52;

    const FINISH_POSITION = 57;

    const TOKENS_PER_PLAYER = 4;

    const TEAMS = {

        rose: {

            name: "Crema de fresa",
            color: "#c18d9a",
            light: "#f2cbd2",
            dark: "#965568",
            start: 0,
            decoration: "bow"

        },

        burgundy: {

            name: "Terciopelo rojo",
            color: "#591d35",
            light: "#a45b70",
            dark: "#361421",
            start: 26,
            decoration: "cherry"

        },

        vanilla: {

            name: "Perla de vainilla",
            color: "#f1e3ce",
            light: "#fff4e5",
            dark: "#b49a68",
            start: 13,
            decoration: "pearl"

        },

        chocolate: {

            name: "Corazón de chocolate",
            color: "#49302b",
            light: "#9c6d59",
            dark: "#261c22",
            start: 39,
            decoration: "heart"

        }

    };

    /* CASILLAS SEGURAS */

    const SAFE_SQUARES = [

        0, 8,

        13, 21,

        26, 34,

        39, 47

    ];

    /* ======================================
       ESTADO DEL JUEGO
    ====================================== */

    let state = null;

    let rollingTimer = null;

    let movementTimer = null;

    let turnTimer = null;

    let session = 0;
    let decisionTimer = null;
    const TURN_SECONDS = 20;
    function armDecision() {
        clearTimeout(decisionTimer);
        state.deadline = Date.now() + TURN_SECONDS * 1000;
        const active = session;
        decisionTimer = setTimeout(() => {
            if (!state || active !== session || !["waiting-roll", "waiting-token"].includes(state.phase)) return;
            const name = getCurrentPlayer().name;
            nextTurn();
            emit("message", {text: name + " agotó su tiempo. Turno perdido.", type: "warning"});
        }, TURN_SECONDS * 1000);
    }
    function clearDecision() { clearTimeout(decisionTimer); if (state) state.deadline = null; }
    function getRemainingSeconds() { return state?.deadline ? Math.max(0, Math.ceil((state.deadline-Date.now())/1000)) : null; }


    /* ======================================
       EVENTOS
    ====================================== */

    function emit(name, detail = {}) {

        document.dispatchEvent(

            new CustomEvent(

                "ludo:" + name,

                {

                    detail

                }

            )

        );

    }

    /* ======================================
       CREAR FICHAS
    ====================================== */

    function createTokens(playerId) {

        return Array.from(

            { length: TOKENS_PER_PLAYER },

            (_, index) => ({

                id: playerId + "-" + index,

                playerId,

                number: index + 1,

                position: -1,

                finished: false

            })

        );

    }

    /* ======================================
       CREAR JUGADOR
    ====================================== */

    function createPlayer(id, name, team) {

        return {

            id,

            name,

            team,

            tokens: createTokens(id),

            captures: 0,

            finishedTokens: 0,

            rolls: 0,

            moves: 0,

            sixes: 0

        };

    }

    /* ======================================
       CREAR PARTIDA
    ====================================== */

    function start(options = {}) {

        destroy();

        const players = [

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

        ];

        state = {

            players,

            currentPlayer: 0,

            dice: null,

            phase: "waiting-roll",

            consecutiveSixes: 0,

            validTokens: [],

            winner: null,

            startedAt: Date.now(),

            finishedAt: null,

            turnNumber: 1,

            lastMove: null,

            history: []

        };

        armDecision();
        emit("started", {

            state: getState()

        });

        return getState();

    }

    /* ======================================
       OBTENER ESTADO
    ====================================== */

    function getState() {

        if (!state) return null;

        return JSON.parse(

            JSON.stringify(state)

        );

    }

    /* ======================================
       JUGADOR ACTUAL
    ====================================== */

    function getCurrentPlayer() {

        if (!state) return null;

        return state.players[

            state.currentPlayer

        ];

    }

    /* ======================================
       BUSCAR FICHA
    ====================================== */

    function findToken(tokenId) {

        if (!state) return null;

        for (const player of state.players) {

            const token = player.tokens.find(

                item => item.id === tokenId

            );

            if (token) {

                return {

                    player,

                    token

                };

            }

        }

        return null;

    }

    /* ======================================
       POSICIÓN GLOBAL

       -1 = Dentro de la casita
       0 a 51 = Camino exterior
       52 a 56 = Camino hacia la meta
       57 = Meta final
    ====================================== */

    function getGlobalPosition(team, position) {

        if (!TEAMS[team]) return null;

        if (position < 0) return null;

        if (position >= TRACK_LENGTH) return null;

        return (

            TEAMS[team].start + position

        ) % TRACK_LENGTH;

    }

    /* ======================================
       CASILLAS SEGURAS
    ====================================== */

    function isSafeSquare(position) {

        return SAFE_SQUARES.includes(position);

    }

    /* ======================================
       COMPROBAR MOVIMIENTO
    ====================================== */

    function canMove(token, dice) {

        if (!token) return false;

        if (token.finished) return false;

        if (!Number.isInteger(dice)) return false;

        if (dice < 1 || dice > 6) return false;

        /* SALIR DE LA CASITA */

        if (token.position === -1) {

            return dice === 6;

        }

        /* LLEGAR CON EL NÚMERO EXACTO */

        return (

            token.position + dice

        ) <= FINISH_POSITION;

    }

    /* ======================================
       MOVIMIENTOS DISPONIBLES
    ====================================== */

    function getValidTokens(player, dice) {

        if (!player) return [];

        return player.tokens

            .filter(token => canMove(token, dice))

            .map(token => token.id);

    }

    /* ======================================
       HISTORIAL
    ====================================== */

    function addHistory(type, detail = {}) {

        if (!state) return;

        state.history.push({

            type,

            turn: state.turnNumber,

            player: getCurrentPlayer()?.id,

            time: Date.now(),

            ...detail

        });

    }

    /* ======================================
       GENERAR DADO
    ====================================== */

    function randomDice() {

        return Math.floor(

            Math.random() * 6

        ) + 1;

    }

    /* ======================================
       LANZAR DADO
    ====================================== */

    function rollDice() {

        if (!state) return false;

        if (state.phase !== "waiting-roll") {

            return false;

        }

        if (state.winner) return false;

        clearDecision();
        state.phase = "rolling";

        const activeSession = session;

        const player = getCurrentPlayer();

        let animationCount = 0;

        emit("rolling", {

            playerId: player.id

        });

        if (activeSession !== session) {

            return false;

        }

        rollingTimer = setInterval(() => {

            if (activeSession !== session) {

                return;

            }

            animationCount++;

            const temporaryValue = randomDice();

            emit("dice-animation", {

                value: temporaryValue

            });

            if (activeSession !== session) {

                return;

            }

            if (animationCount >= 12) {

                clearInterval(rollingTimer);

                rollingTimer = null;

                finishRoll(randomDice());

            }

        }, 65);

        return true;

    }

    /* ======================================
       RESULTADO DEL DADO
    ====================================== */

    function finishRoll(value) {

        if (!state) return;

        const activeSession = session;

        const player = getCurrentPlayer();

        state.dice = value;

        player.rolls++;

        if (value === 6) {

            state.consecutiveSixes++;

            player.sixes++;

        } else {

            state.consecutiveSixes = 0;

        }

        addHistory("dice", {

            value

        });

        emit("dice-result", {

            value,

            playerId: player.id,

            consecutiveSixes:

                state.consecutiveSixes

        });

        if (activeSession !== session) return;

        /* TRES SEIS CONSECUTIVOS */

        if (state.consecutiveSixes >= 3) {

            state.phase = "waiting-turn";

            state.validTokens = [];

            emit("message", {

                text:

                    player.name +

                    " sacó tres seis seguidos. Turno perdido.",

                type: "warning"

            });

            scheduleTurn(1100);

            return;

        }

        /* BUSCAR FICHAS DISPONIBLES */

        state.validTokens = getValidTokens(

            player,

            value

        );

        /* SIN MOVIMIENTOS */

        if (state.validTokens.length === 0) {

            state.phase = "waiting-turn";

            emit("no-moves", {

                playerId: player.id,

                dice: value

            });

            emit("message", {

                text:

                    player.name +

                    " no tiene movimientos disponibles.",

                type: "neutral"

            });

            if (value === 6) {

                scheduleExtraTurn(1100);

            } else {

                scheduleTurn(1100);

            }

            return;

        }

        /* ESPERAR SELECCIÓN */

        state.phase = "waiting-token";
        armDecision();

        emit("select-token", {

            playerId: player.id,

            tokens: [...state.validTokens],

            dice: value

        });

    }

    /* ======================================
       MOVER FICHA
    ====================================== */

    function moveToken(tokenId) {

        if (!state) return false;

        if (state.phase !== "waiting-token") {

            return false;

        }

        if (!state.validTokens.includes(tokenId)) {

            return false;

        }

        const result = findToken(tokenId);

        if (!result) return false;

        const { player, token } = result;

        if (player.id !== getCurrentPlayer().id) {

            return false;

        }

        const dice = state.dice;

        if (!canMove(token, dice)) {

            return false;

        }

        clearDecision();
        state.phase = "moving";

        state.validTokens = [];

        const origin = token.position;

        const destination = origin === -1

            ? 0

            : origin + dice;

        const activeSession = session;

        emit("move-start", {

            playerId: player.id,

            tokenId,

            origin,

            destination

        });

        if (activeSession !== session) {

            return false;

        }

        /* SALIR DE LA CASITA */

        if (origin === -1) {

            token.position = 0;

            emit("token-step", {

                tokenId,

                playerId: player.id,

                position: 0,

                fromHome: true

            });

            if (activeSession !== session) {

                return false;

            }

            movementTimer = setTimeout(() => {

                movementTimer = null;

                if (activeSession !== session) {

                    return;

                }

                finishMove(

                    player,

                    token,

                    origin,

                    dice

                );

            }, 300);

            return true;

        }

        /* MOVIMIENTO CASILLA POR CASILLA */

        function step() {

            movementTimer = null;

            if (activeSession !== session) {

                return;

            }

            token.position++;

            emit("token-step", {

                tokenId,

                playerId: player.id,

                position: token.position,

                destination

            });

            if (activeSession !== session) {

                return;

            }

            if (token.position < destination) {

                movementTimer = setTimeout(

                    step,

                    160

                );

            } else {

                movementTimer = setTimeout(() => {

                    movementTimer = null;

                    if (activeSession !== session) {

                        return;

                    }

                    finishMove(

                        player,

                        token,

                        origin,

                        dice

                    );

                }, 180);

            }

        }

        movementTimer = setTimeout(step, 120);

        return true;

    }

    /* ======================================
       CAPTURAR FICHAS RIVALES
    ====================================== */

    function captureTokens(player, token) {

        const globalPosition = getGlobalPosition(

            player.team,

            token.position

        );

        if (globalPosition === null) {

            return [];

        }

        if (isSafeSquare(globalPosition)) {

            return [];

        }

        const captured = [];

        state.players.forEach(opponent => {

            if (opponent.id === player.id) {

                return;

            }

            opponent.tokens.forEach(enemy => {

                if (enemy.finished) return;

                const enemyPosition = getGlobalPosition(

                    opponent.team,

                    enemy.position

                );

                if (enemyPosition === globalPosition) {

                    enemy.position = -1;

                    enemy.finished = false;

                    player.captures++;

                    captured.push({

                        tokenId: enemy.id,

                        playerId: opponent.id

                    });

                }

            });

        });

        return captured;

    }

    /* ======================================
       FINALIZAR MOVIMIENTO
    ====================================== */

    function finishMove(

        player,

        token,

        origin,

        dice

    ) {

        if (!state) return;

        const activeSession = session;

        player.moves++;

        let reachedFinish = false;

        /* LLEGADA A LA META */

        if (token.position === FINISH_POSITION) {

            token.finished = true;

            player.finishedTokens++;

            reachedFinish = true;

            emit("token-finished", {

                playerId: player.id,

                tokenId: token.id,

                finishedTokens:

                    player.finishedTokens

            });

            if (activeSession !== session) return;

            emit("message", {

                text:

                    "♡ " +

                    player.name +

                    " llevó un pastelito a la meta.",

                type: "success"

            });

            if (activeSession !== session) return;

        }

        /* CAPTURAS */

        const captured = captureTokens(

            player,

            token

        );

        if (captured.length > 0) {

            emit("capture", {

                playerId: player.id,

                tokenId: token.id,

                captured

            });

            if (activeSession !== session) return;

            emit("message", {

                text:

                    player.name +

                    " capturó " +

                    captured.length +

                    " pastelito(s).",

                type: "capture"

            });

            if (activeSession !== session) return;

        }

        state.lastMove = {

            playerId: player.id,

            tokenId: token.id,

            origin,

            destination: token.position,

            dice,

            captured,

            reachedFinish

        };

        addHistory(

            "move",

            state.lastMove

        );

        emit("move-end", {

            ...state.lastMove

        });

        if (activeSession !== session) return;

        /* COMPROBAR VICTORIA */

        if (

            player.finishedTokens ===

            TOKENS_PER_PLAYER

        ) {

            finishGame(player);

            return;

        }

        state.phase = "waiting-turn";

        /* TURNOS ADICIONALES */

        if (

            dice === 6 ||

            captured.length > 0 ||

            reachedFinish

        ) {

            emit("extra-turn", {

                playerId: player.id,

                reason:

                    dice === 6

                        ? "six"

                        : captured.length > 0

                            ? "capture"

                            : "finish"

            });

            scheduleExtraTurn(850);

        } else {

            scheduleTurn(850);

        }

    }

    /* ======================================
       PROGRAMAR CAMBIO DE TURNO
    ====================================== */

    function scheduleTurn(delay = 700) {

        clearTimeout(turnTimer);

        const activeSession = session;

        turnTimer = setTimeout(() => {

            turnTimer = null;

            if (activeSession !== session) return;

            nextTurn();

        }, delay);

    }

    /* ======================================
       PROGRAMAR TURNO ADICIONAL
    ====================================== */

    function scheduleExtraTurn(delay = 700) {

        clearTimeout(turnTimer);

        const activeSession = session;

        turnTimer = setTimeout(() => {

            turnTimer = null;

            if (activeSession !== session) return;

            repeatTurn();

        }, delay);

    }

    /* ======================================
       REPETIR TURNO
    ====================================== */

    function repeatTurn() {

        if (!state || state.winner) return;

        state.dice = null;

        state.validTokens = [];

        state.phase = "waiting-roll";
        armDecision();

        emit("turn", {

            playerId: getCurrentPlayer().id,

            playerName: getCurrentPlayer().name,

            extra: true,

            turnNumber: state.turnNumber

        });

    }

    /* ======================================
       SIGUIENTE TURNO
    ====================================== */

    function nextTurn() {

        if (!state || state.winner) return;

        state.currentPlayer = (

            state.currentPlayer + 1

        ) % state.players.length;

        state.dice = null;

        state.validTokens = [];

        state.consecutiveSixes = 0;

        state.turnNumber++;

        state.phase = "waiting-roll";
        armDecision();

        emit("turn", {

            playerId: getCurrentPlayer().id,

            playerName: getCurrentPlayer().name,

            extra: false,

            turnNumber: state.turnNumber

        });

    }

    /* ======================================
       TIEMPO DE PARTIDA
    ====================================== */

    function getElapsedSeconds() {

        if (!state) return 0;

        const end = state.finishedAt || Date.now();

        return Math.floor(

            (end - state.startedAt) / 1000

        );

    }

    function formatTime(seconds) {

        const minutes = Math.floor(

            seconds / 60

        );

        const remaining = seconds % 60;

        return (

            String(minutes).padStart(2, "0") +

            ":" +

            String(remaining).padStart(2, "0")

        );

    }

    /* ======================================
       GUARDAR RECOMPENSAS
    ====================================== */

    function saveVictory(player) {

        const key = "enchanted-ludo-victories";

        try {

            const stored = JSON.parse(

                localStorage.getItem(key) || "{}"

            );

            const victories =

                stored &&

                typeof stored === "object" &&

                !Array.isArray(stored)

                    ? stored

                    : {};

            victories[player.id] =

                (Number(victories[player.id]) || 0) + 1;

            localStorage.setItem(

                key,

                JSON.stringify(victories)

            );

            return victories[player.id];

        } catch (error) {

            console.warn(

                "No se pudo guardar la victoria.",

                error

            );

            return null;

        }

    }

    /* ======================================
       FINALIZAR PARTIDA
    ====================================== */

    function finishGame(player) {

        state.winner = player.id;

        state.finishedAt = Date.now();

        state.phase = "finished";

        state.validTokens = [];

        const victories = saveVictory(player);

        emit("finished", {

            winner: player.id,

            winnerName: player.name,

            team: player.team,

            captures: player.captures,

            moves: player.moves,

            rolls: player.rolls,

            seconds: getElapsedSeconds(),

            time: formatTime(

                getElapsedSeconds()

            ),

            victories,

            state: getState()

        });

    }

    /* ======================================
       REINICIAR PARTIDA
    ====================================== */

    function restart() {

        if (!state) {

            return start();

        }

        const options = {

            playerOne: state.players[0].name,

            playerTwo: state.players[1].name

        };

        return start(options);

    }

    /* ======================================
       CERRAR PARTIDA
    ====================================== */

    function destroy() {

        clearDecision();
        session++;

        clearInterval(rollingTimer);

        clearTimeout(movementTimer);

        clearTimeout(turnTimer);

        rollingTimer = null;

        movementTimer = null;

        turnTimer = null;

        state = null;

    }

    /* ======================================
       API PÚBLICA
    ====================================== */

    return {

        TEAMS,

        SAFE_SQUARES,

        TRACK_LENGTH,

        FINISH_POSITION,

        TOKENS_PER_PLAYER,

        start,

        restart,

        destroy,

        rollDice,

        moveToken,

        getState,

        getGlobalPosition,

        isSafeSquare,

        getElapsedSeconds,

        formatTime,
        getRemainingSeconds

    };

})();
