/* ==========================================
   LA SALA DE JUEGOS ENCANTADA
   THE GALERÍA REAL
   PUZZLE ENGINE 1.0
========================================== */

const RoyalPuzzle = (() => {

    const DIFFICULTIES = {

        easy: 4,
        medium: 6,
        hard: 8, expert: 10, master: 12

    };

    let state = null;

    let elements = {};

    let artwork = null;

    let timer = null;

    let drag = null;

    let selectedPiece = null;

    /* ======================================
       MEZCLAR PIEZAS
    ====================================== */

    function shuffle(array) {

        const result = [...array];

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
       CREAR ESTADO DEL JUEGO
    ====================================== */

    function createState(artworkId, difficulty) {

        const grid = DIFFICULTIES[difficulty];

        const total = grid * grid;

        const pieces = [];

        for (let i = 0; i < total; i++) {

            pieces.push({

                id: i,

                row: Math.floor(i / grid),

                col: i % grid,

                placed: false,

                placedBy: null

            });

        }

        return {

            artworkId,

            difficulty,

            grid,

            total,

            pieces,

            order: shuffle(
                pieces.map(piece => piece.id)
            ),

            placed: 0,

            startedAt: Date.now(),

            finishedAt: null,

            completed: false,

            moves: 0,

            mistakes: 0,

            contributions: {

                rosie: 0,

                cherry: 0

            }

        };

    }

    /* ======================================
       EVENTOS DEL ROMPECABEZAS
    ====================================== */

    function emit(name, detail = {}) {

        document.dispatchEvent(

            new CustomEvent(

                `puzzle:${name}`,

                { detail }

            )

        );

    }

    /* ======================================
       GENERAR PIEZA
    ====================================== */

    function createPieceCanvas(piece) {

        const size =
            GalleryIllustrations.SIZE / state.grid;

        const canvas = document.createElement(
            "canvas"
        );

        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext("2d");

        ctx.imageSmoothingEnabled = false;

        ctx.drawImage(

            artwork,

            piece.col * size,

            piece.row * size,

            size,

            size,

            0,

            0,

            size,

            size

        );

        canvas.style.imageRendering = "pixelated";

        canvas.draggable = false;

        return canvas;

    }

    /* ======================================
       CREAR TABLERO
    ====================================== */

    function renderBoard() {

        if (!elements.board) return;

        elements.board.innerHTML = "";

        elements.board.style.display = "grid";

        elements.board.style.gridTemplateColumns =
            `repeat(${state.grid}, minmax(0, 1fr))`;

        elements.board.style.aspectRatio = "1";

        for (let i = 0; i < state.total; i++) {

            const slot = document.createElement(
                "button"
            );

            slot.type = "button";

            slot.className = "puzzle-slot";

            slot.dataset.slot = i;

            slot.setAttribute(
                "aria-label",
                `Posición ${i + 1}`
            );

            slot.style.aspectRatio = "1";

            slot.addEventListener("click", () => {

                if (selectedPiece === null) return;

                placePiece(
                    selectedPiece,
                    i
                );

            });

            elements.board.appendChild(slot);

        }

        state.pieces.forEach(piece => {

            if (piece.placed) {

                renderPlacedPiece(piece);

            }

        });

    }

    /* ======================================
       CREAR BANDEJA DE PIEZAS
    ====================================== */

    function renderTray() {

        if (!elements.tray) return;

        elements.tray.innerHTML = "";

        state.order.forEach(id => {

            const piece = state.pieces[id];

            if (piece.placed) return;

            const button = document.createElement(
                "button"
            );

            button.type = "button";

            button.className = "puzzle-piece";

            button.dataset.piece = piece.id;

            button.setAttribute(
                "aria-label",
                `Pieza ${piece.id + 1}`
            );

            button.style.touchAction = "none";

            button.appendChild(
                createPieceCanvas(piece)
            );

            button.addEventListener(

                "pointerdown",

                event => startDrag(
                    event,
                    piece.id,
                    button
                )

            );

            button.addEventListener(

                "click",

                event => {

                    if (event.detail === 0) {

                        selectPiece(piece.id);

                    }

                }

            );

            elements.tray.appendChild(button);

        });

        updateSelection();

    }

    /* ======================================
       SELECCIONAR PIEZA
    ====================================== */

    function selectPiece(id) {

        if (!state || state.completed) return;

        if (!state.pieces[id]) return;

        if (state.pieces[id].placed) return;

        selectedPiece =
            selectedPiece === id ? null : id;

        updateSelection();

    }

    function updateSelection() {

        if (!elements.tray) return;

        elements.tray.querySelectorAll(
            ".puzzle-piece"
        ).forEach(button => {

            const selected =

                Number(button.dataset.piece)
                === selectedPiece;

            button.classList.toggle(
                "selected",
                selected
            );

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });

    }

    /* ======================================
       ARRASTRAR PIEZAS
    ====================================== */

    function startDrag(event, id, element) {

        if (!state || state.completed) return;

        if (drag) return;

        if (event.button !== 0) return;

        event.preventDefault();

        const bounds =
            element.getBoundingClientRect();

        const ghost = document.createElement(
            "div"
        );

        ghost.className = "puzzle-drag-ghost";

        ghost.appendChild(
            createPieceCanvas(state.pieces[id])
        );

        Object.assign(ghost.style, {

            position: "fixed",

            width: `${bounds.width}px`,

            height: `${bounds.height}px`,

            pointerEvents: "none",

            zIndex: "99999",

            opacity: ".92",

            left: `${event.clientX}px`,

            top: `${event.clientY}px`,

            transform: "translate(-50%, -50%)",

            display: "none"

        });

        document.body.appendChild(ghost);

        drag = {

            id,

            ghost,

            element,

            pointerId: event.pointerId,

            startX: event.clientX,

            startY: event.clientY,

            moved: false

        };

        element.setPointerCapture(
            event.pointerId
        );

        element.addEventListener(
            "pointermove",
            moveDrag
        );

        element.addEventListener(
            "pointerup",
            endDrag
        );

        element.addEventListener(
            "pointercancel",
            cancelDrag
        );

    }

    function moveDrag(event) {

        if (!drag) return;

        if (event.pointerId !== drag.pointerId) {
            return;
        }

        const distance = Math.hypot(

            event.clientX - drag.startX,

            event.clientY - drag.startY

        );

        if (distance > 5) {

            drag.moved = true;

            drag.ghost.style.display = "block";

            drag.element.style.opacity = ".35";

        }

        if (!drag.moved) return;

        drag.ghost.style.left =
            `${event.clientX}px`;

        drag.ghost.style.top =
            `${event.clientY}px`;

        clearHover();

        const target = document.elementFromPoint(

            event.clientX,

            event.clientY

        );

        const slot = target?.closest(
            ".puzzle-slot"
        );

        if (
            slot &&
            elements.board.contains(slot) &&
            !slot.classList.contains("filled")
        ) {

            slot.classList.add("hover");

        }

    }

    function endDrag(event) {

        if (!drag) return;

        if (event.pointerId !== drag.pointerId) {
            return;
        }

        const id = drag.id;

        const moved = drag.moved;

        const target = document.elementFromPoint(

            event.clientX,

            event.clientY

        );

        const slot = target?.closest(
            ".puzzle-slot"
        );

        cleanupDrag();

        if (!moved) {

            selectPiece(id);

            return;

        }

        if (
            slot &&
            elements.board.contains(slot)
        ) {

            placePiece(
                id,
                Number(slot.dataset.slot)
            );

        }

    }

    function cancelDrag() {

        cleanupDrag();

    }

    function cleanupDrag() {

        if (!drag) return;

        const { element, pointerId, ghost } = drag;

        element.style.opacity = "";

        element.removeEventListener(
            "pointermove",
            moveDrag
        );

        element.removeEventListener(
            "pointerup",
            endDrag
        );

        element.removeEventListener(
            "pointercancel",
            cancelDrag
        );

        if (
            element.hasPointerCapture(pointerId)
        ) {

            element.releasePointerCapture(
                pointerId
            );

        }

        ghost.remove();

        drag = null;

        clearHover();

    }

    function clearHover() {

        if (!elements.board) return;

        elements.board.querySelectorAll(
            ".hover"
        ).forEach(slot => {

            slot.classList.remove("hover");

        });

    }

    /* ======================================
       COLOCAR PIEZA
    ====================================== */

    function placePiece(
        pieceId,
        slotId,
        player = "rosie"
    ) {

        if (!state || state.completed) {
            return false;
        }

        const piece = state.pieces[pieceId];

        if (!piece || piece.placed) {
            return false;
        }

        if (
            !Number.isInteger(slotId) ||
            slotId < 0 ||
            slotId >= state.total
        ) {

            return false;

        }

        if (state.pieces[slotId].placed) {
            return false;
        }

        state.moves++;

        /* Posición incorrecta */

        if (pieceId !== slotId) {

            state.mistakes++;

            showMistake(slotId);

            emit("mistake", {

                pieceId,

                slotId,

                player

            });

            return false;

        }

        /* Posición correcta */

        piece.placed = true;

        piece.placedBy = player;

        state.placed++;

        if (
            Object.hasOwn(
                state.contributions,
                player
            )
        ) {

            state.contributions[player]++;

        }

        selectedPiece = null;

        renderPlacedPiece(piece);

        removeTrayPiece(pieceId);

        updateSelection();

        updateProgress();

        emit("placed", {

            pieceId,

            slotId,

            player,

            placed: state.placed,

            total: state.total

        });

        if (state.placed === state.total) {

            completePuzzle();

        }

        return true;

    }

    /* ======================================
       MOSTRAR PIEZA COLOCADA
    ====================================== */

    function renderPlacedPiece(piece) {

        if (!elements.board) return;

        const slot = elements.board.querySelector(

            `[data-slot="${piece.id}"]`

        );

        if (!slot) return;

        slot.innerHTML = "";

        slot.appendChild(
            createPieceCanvas(piece)
        );

        slot.classList.add("filled");

        slot.disabled = true;

    }

    function removeTrayPiece(id) {

        if (!elements.tray) return;

        const piece = elements.tray.querySelector(

            `[data-piece="${id}"]`

        );

        if (piece) {

            piece.remove();

        }

    }

    /* ======================================
       ERROR DE POSICIÓN
    ====================================== */

    function showMistake(slotId) {

        if (!elements.board) return;

        const slot = elements.board.querySelector(

            `[data-slot="${slotId}"]`

        );

        if (!slot) return;

        slot.classList.remove("incorrect");

        void slot.offsetWidth;

        slot.classList.add("incorrect");

        setTimeout(() => {

            slot.classList.remove("incorrect");

        }, 450);

    }

    /* ======================================
       PROGRESO
    ====================================== */

    function updateProgress() {

        const percentage = Math.round(

            state.placed / state.total * 100

        );

        if (elements.progress) {

            elements.progress.textContent =

                `${state.placed} / ${state.total}`;

        }

        if (elements.progressBar) {

            elements.progressBar.style.width =
                `${percentage}%`;

        }

        if (elements.percentage) {

            elements.percentage.textContent =
                `${percentage}%`;

        }

        if (elements.moves) {

            elements.moves.textContent =
                state.moves;

        }

    }

    /* ======================================
       CRONÓMETRO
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

    function formatTime(seconds) {

        const minutes = Math.floor(
            seconds / 60
        );

        const remaining = seconds % 60;

        return (

            String(minutes).padStart(2, "0")

            + ":" +

            String(remaining).padStart(2, "0")

        );

    }

    function updateTimer() {

        if (!elements.timer) return;

        elements.timer.textContent =

            formatTime(getElapsedSeconds());

    }

    function startTimer() {

        stopTimer();

        updateTimer();

        timer = setInterval(

            updateTimer,

            1000

        );

    }

    function stopTimer() {

        if (timer !== null) {

            clearInterval(timer);

            timer = null;

        }

    }

    /* ======================================
       VISTA PREVIA
    ====================================== */

    function renderPreview() {

        if (!elements.preview) return;

        elements.preview.innerHTML = "";

        const canvas = document.createElement(
            "canvas"
        );

        canvas.width =
            GalleryIllustrations.SIZE;

        canvas.height =
            GalleryIllustrations.SIZE;

        const ctx = canvas.getContext("2d");

        ctx.imageSmoothingEnabled = false;

        ctx.drawImage(artwork, 0, 0);

        canvas.style.imageRendering =
            "pixelated";

        elements.preview.appendChild(canvas);

    }

    function togglePreview() {

        if (!elements.preview) return;

        elements.preview.hidden =
            !elements.preview.hidden;

    }

    /* ======================================
       COLECCIÓN DESBLOQUEADA
    ====================================== */

    function getUnlockedArtworks() {

        try {

            const saved = JSON.parse(

                localStorage.getItem(
                    "enchanted-gallery-unlocked"
                ) || "[]"

            );

            return Array.isArray(saved)
                ? saved
                : [];

        } catch {

            return [];

        }

    }

    function unlockArtwork(id) {

        const unlocked = getUnlockedArtworks();

        if (unlocked.includes(id)) {

            return false;

        }

        unlocked.push(id);

        try {

            localStorage.setItem(

                "enchanted-gallery-unlocked",

                JSON.stringify(unlocked)

            );

            return true;

        } catch {

            return false;

        }

    }

    /* ======================================
       COMPLETAR ROMPECABEZAS
    ====================================== */

    function completePuzzle() {

        state.completed = true;

        state.finishedAt = Date.now();

        stopTimer();

        updateTimer();

        const unlocked = unlockArtwork(

            state.artworkId

        );

        const result = {

            artworkId: state.artworkId,

            difficulty: state.difficulty,

            pieces: state.total,

            seconds: getElapsedSeconds(),

            time: formatTime(
                getElapsedSeconds()
            ),

            moves: state.moves,

            mistakes: state.mistakes,

            contributions: {

                ...state.contributions

            },

            newArtwork: unlocked

        };

        if (elements.board) {

            elements.board.classList.add(
                "completed"
            );

        }

        emit("completed", result);

    }

    /* ======================================
       INICIAR ROMPECABEZAS
    ====================================== */

    function start(options = {}) {

        const {

            artworkId = "rosewood",

            difficulty = "easy",

            board,

            tray,

            preview,

            progress,

            progressBar,

            percentage,

            timer: timerElement,

            moves

        } = options;

        if (!DIFFICULTIES[difficulty]) {

            throw new Error(
                "Dificultad no válida."
            );

        }

        const newArtwork =
            GalleryIllustrations.create(
                artworkId
            );

        if (!newArtwork) {

            throw new Error(
                "El cuadro no existe."
            );

        }

        if (!board || !tray) {

            throw new Error(
                "Falta el tablero o la bandeja."
            );

        }

        destroy();

        elements = {

            board,

            tray,

            preview,

            progress,

            progressBar,

            percentage,

            timer: timerElement,

            moves

        };

        artwork = newArtwork;

        state = createState(

            artworkId,

            difficulty

        );

        selectedPiece = null;

        elements.board.classList.remove(
            "completed"
        );

        renderBoard();

        renderTray();

        renderPreview();

        updateProgress();

        startTimer();

        emit("started", getState());

        return getState();

    }

    /* ======================================
       ESTADO DEL JUEGO
       PREPARACIÓN MULTIJUGADOR
    ====================================== */

    function getState() {

        if (!state) return null;

        return JSON.parse(
            JSON.stringify(state)
        );

    }

    /* ======================================
       APLICAR MOVIMIENTO REMOTO
    ====================================== */

    function applyRemoteMove(move) {

        if (!move) return false;

        return placePiece(

            move.pieceId,

            move.slotId,

            move.player

        );

    }

    /* ======================================
       REINICIAR ROMPECABEZAS
    ====================================== */

    function restart() {

        if (!state) return;

        return start({

            artworkId: state.artworkId,

            difficulty: state.difficulty,

            board: elements.board,

            tray: elements.tray,

            preview: elements.preview,

            progress: elements.progress,

            progressBar: elements.progressBar,

            percentage: elements.percentage,

            timer: elements.timer,

            moves: elements.moves

        });

    }

    /* ======================================
       CERRAR JUEGO
    ====================================== */

    function destroy() {

        cleanupDrag();

        stopTimer();

        selectedPiece = null;

        state = null;

        artwork = null;

        elements = {};

    }

    /* ======================================
       FUNCIONES PÚBLICAS
    ====================================== */

    return {

        DIFFICULTIES,

        start,

        restart,

        destroy,

        placePiece,

        selectPiece,

        togglePreview,

        getState,

        getElapsedSeconds,

        getUnlockedArtworks,

        applyRemoteMove

    };

})();