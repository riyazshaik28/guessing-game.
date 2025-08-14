let randomNumber;
let attemptsLeft;
const maxAttempts = 10;
let highScore = localStorage.getItem("highScore") || 0;

const input = document.getElementById('userInput');
const message = document.getElementById('message');
const restartBtn = document.getElementById('restartBtn');
const attemptsText = document.getElementById('attempts');
const highScoreText = document.getElementById('highScore');

const successSound = document.getElementById('successSound');
const errorSound = document.getElementById('errorSound');
const gameOverSound = document.getElementById('gameOverSound');

function initGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attemptsLeft = maxAttempts;
    updateAttempts();
    input.value = '';
    input.disabled = false;
    restartBtn.style.display = 'none';
    message.textContent = '';
    highScoreText.textContent = `High Score: ${highScore}`;
}

function updateAttempts() {
    attemptsText.textContent = `Attempts Left: ${attemptsLeft}`;
}

function checkGuess() {
    const guess = parseInt(input.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        message.textContent = "Please enter a valid number between 1 and 100.";
        message.style.color = '#fff';
        return;
    }

    if (guess === randomNumber) {
        successSound.play();
        message.textContent = `🎉 Correct! The number was ${randomNumber}.`;
        message.style.color = '#00e676';
        input.disabled = true;
        restartBtn.style.display = 'inline-block';

        const score = attemptsLeft;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore);
            highScoreText.textContent = `High Score: ${highScore}`;
        }
    } else {
        errorSound.play();
        attemptsLeft--;
        updateAttempts();

        if (attemptsLeft === 0) {
            gameOverSound.play();
            message.textContent = `💥 Game Over! The number was ${randomNumber}.`;
            message.style.color = '#ff5252';
            input.disabled = true;
            restartBtn.style.display = 'inline-block';
        } else {
            message.textContent = guess > randomNumber
                ? "📈 Too high! Try again."
                : "📉 Too low! Try again.";
            message.style.color = '#ffc107';
        }
    }

    input.value = '';
    input.focus();
}

function restartGame() {
    initGame();
}

initGame(); // Initialize on load
