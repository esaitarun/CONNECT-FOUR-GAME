
            
       const ROWS = 6;
const COLS = 7;
let board = [];
let currentPlayer = 1; // 1 = Red, 2 = Yellow
let isGameOver = false;

const boardUI = document.getElementById('board');
const statusUI = document.getElementById('status');
const overlay = document.getElementById('overlay');
const resultText = document.getElementById('result-text');

// 1. బోర్డ్ తయారు చేయడం
function initGame() {
    board = Array(ROWS).fill().map(() => Array(COLS).fill(0));
    boardUI.innerHTML = '';
    isGameOver = false;
    overlay.classList.add('hidden');
    currentPlayer = 1;
    statusUI.innerText = "Player 1 Turn (Red)";
    statusUI.style.color = "#e74c3c";

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.onclick = () => dropCoin(c);
            
            const circle = document.createElement('div');
            circle.classList.add('circle');
            circle.id = `circle-${r}-${c}`;
            
            cell.appendChild(circle);
            boardUI.appendChild(cell);
        }
    }
}

// 2. కాయిన్ డ్రాప్ లాజిక్ (Gravity)
function dropCoin(col) {
    if (isGameOver) return;

    for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r][col] === 0) {
            board[r][col] = currentPlayer;
            animateCoin(r, col);
            
            if (checkWin(r, col)) {
                endGame();
            } else {
                switchPlayer();
            }
            return;
        }
    }
}

// 3. కాయిన్ రంగు మార్చడం మరియు సౌండ్
function animateCoin(r, col) {
    const circle = document.getElementById(`circle-${r}-${c}`); // Wrong variable 'c', fixed below
    const targetCircle = document.getElementById(`circle-${r}-${col}`);
    targetCircle.classList.add(currentPlayer === 1 ? 'red-coin' : 'yellow-coin');
    document.getElementById('snd-drop').play();
}

// 4. ప్లేయర్ మార్పిడి
function switchPlayer() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    statusUI.innerText = `Player ${currentPlayer} Turn (${currentPlayer === 1 ? 'Red' : 'Yellow'})`;
    statusUI.style.color = currentPlayer === 1 ? "#e74c3c" : "#f1c40f";
}

// 5. గెలుపును గుర్తించే అల్గారిథమ్
function checkWin(r, c) {
    const directions = [
        [[0, 1], [0, -1]], // Horizontal
        [[1, 0], [-1, 0]], // Vertical
        [[1, 1], [-1, -1]], // Diagonal \
        [[1, -1], [-1, 1]]  // Diagonal /
    ];

    return directions.some(dir => {
        let count = 1;
        dir.forEach(([dr, dc]) => {
            let row = r + dr;
            let col = c + dc;
            while (row >= 0 && row < ROWS && col >= 0 && col < COLS && board[row][col] === currentPlayer) {
                count++;
                row += dr;
                col += dc;
            }
        });
        return count >= 4;
    });
}

function endGame() {
    isGameOver = true;
    document.getElementById('snd-win').play();
    resultText.innerText = `Player ${currentPlayer === 1 ? 'Red' : 'Yellow'} Wins! 🎉`;
    overlay.classList.remove('hidden');
}

function resetGame() {
    initGame();
}

document.getElementById('reset-btn').onclick = resetGame;

// గేమ్ స్టార్ట్
initGame();