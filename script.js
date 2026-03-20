const boardSize = 8;
const gameBoard = document.getElementById('gameBoard');
const gaugeFill = document.getElementById('gaugeFill');
const gaugeText = document.getElementById('gaugeText');
const statusText = document.getElementById('gameStatus');
const movesCountText = document.getElementById('movesCount');

let joueur = { x: 3, y: 3 };
let seauPlein = false;
let arrosageCount = 0;
let deplacements = 0;
let bloquerCompteurTours = {};

function createBoard() {
    gameBoard.innerHTML = '';

    for (let y = 0; y < boardSize; y++) {
        for (let x = 0; x < boardSize; x++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.x = x;
            cell.dataset.y = y;

            const cle = `${x},${y}`;
            const estBloque = bloquerCompteurTours[cle] > 0;
            const surEau = (x === 0 && y === 0) || 
                            (x === 0 && y === 7) ||
                            (x === 7 && y === 0) ||
                            (x === 7 && y === 7);
            const surPlante = x === 3 && y === 3;
            const estJoueur = x === joueur.x && y === joueur.y;
            const isAdj = isAdjacent(x, y);

            if (estBloque) {
                cell.classList.add('blocked');
                cell.textContent = '❌';
            }
            else if (estJoueur) {
                cell.classList.add('player');
                cell.innerHTML = '🪣';
            }
            else if (surEau) {
                cell.classList.add('water-source');
                cell.innerHTML = '💧';
            }
            else if (surPlante) {
                cell.classList.add('plant');
                cell.innerHTML = '🌱';
            }
            else if (isAdj) {
                cell.classList.add('possible-move');
            }

            cell.addEventListener('click', () => handleMove(x, y));
            gameBoard.appendChild(cell);
        }
    }

    updateBlockedCells();
}

function isAdjacent(x, y) {
    const dx = Math.abs(joueur.x - x);
    const dy = Math.abs(joueur.y - y);
    return dx <= 1 && dy <= 1 && !(dx === 0 && dy === 0);
}

function handleMove(x, y) {
    if (!isAdjacent(x, y)) return;

    const cle = `${x},${y}`;
    if (bloquerCompteurTours[cle] > 0) return;

    joueur = { x, y };
    deplacements++;
    movesCountText.textContent = deplacements;

    // Si source d'eau
    if ((x === 0 && y === 0) ||
        (x === 0 && y === 7) ||
        (x === 7 && y === 0) ||
        (x === 7 && y === 7)) {
        seauPlein = true;
        statusText.textContent = 'Le Seau est rempli 💧 Retourle à la plante';
    } else if (x === 3 && y === 3 && seauPlein) {
        arrosageCount++;
        seauPlein = false;
        updateGauge();

        if (arrosageCount === 3) {
            statusText.innerHTML = '<h3>BRAVO !!! </h3> Plante bien arrosée ! Vous avez gagné !';
        }
        else {
        statusText.textContent = `Plante arrosée ! (${arrosageCount}/3)`;
        }

    } else {
        statusText.textContent = '';
    }

    createBoard();
}

function updateGauge() {
    gaugeFill.style.width = `${(arrosageCount / 3) * 100}%`;
    gaugeText.textContent = `${arrosageCount}/3 arrosages`;
}

function updateBlockedCells() {
    for (const cle in bloquerCompteurTours) {
        bloquerCompteurTours[cle]--;
        if (bloquerCompteurTours[cle] <= 0) delete bloquerCompteurTours[cle];
    }

    const nbToBlock = Math.floor(Math.random() * 2) + 1;

    for (let i = 0; i < nbToBlock; i++) {
        let x, y, cle;
        do {
            x = Math.floor(Math.random() * boardSize);
            y = Math.floor(Math.random() * boardSize);
            cle = `${x},${y}`;
        } while (bloquerCompteurTours[cle] ||
                 (x === 3 && y === 3) ||
                 (x === joueur.x && y === joueur.y));

        bloquerCompteurTours[cle] = 2;
    }
}

function startNewGame() {
    joueur = { x: 3, y: 3 };
    seauPlein = false;
    arrosageCount = 0;
    deplacements = 0;
    bloquerCompteurTours = {};
    statusText.textContent = `Trouvez une source d'eau !`;
    gaugeFill.style.width = '0%';
    gaugeText.textContent = '0/3 arrosages';
    movesCountText.textContent = '0';
    createBoard();
}

function toggleInstructions() {
    const instructions = document.getElementById('instructions');
    instructions.style.display = instructions.style.display === 'none' ? 'block' : 'none';
}

window.onload = function() {
    createBoard();
};
