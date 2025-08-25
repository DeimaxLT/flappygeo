const bird = document.getElementById('bird');
const gameContainer = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');

let birdTop = 200;
let birdVelocity = 0;
let gravity = 0.6;
let isGameOver = false;
let score = 0;
let level = 1;
const maxLevel = 20;
const jumpHeight = -8; // smaller jump

// Jump function
function jump() {
    if (!isGameOver) birdVelocity = jumpHeight;
}

// Controls: Spacebar, click, or tap
document.addEventListener('keydown', (e) => { if(e.code === "Space") jump(); });
gameContainer.addEventListener('click', jump);
gameContainer.addEventListener('touchstart', jump);

// Create a pipe pair
function createPipe() {
    const pipeGap = Math.max(120 - level*3, 80); // gap decreases as level increases
    const pipeWidth = 60;
    const minHeight = 50;
    const maxHeight = 400;

    const topPipeHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
    const bottomPipeHeight = gameContainer.clientHeight - topPipeHeight - pipeGap;

    const topPipe = document.createElement('div');
    topPipe.classList.add('pipe');
    topPipe.style.height = `${topPipeHeight}px`;
    topPipe.style.top = `0px`;
    topPipe.style.left = `${gameContainer.clientWidth}px`;
    topPipe.passed = false; // flag for score
    gameContainer.appendChild(topPipe);

    const bottomPipe = document.createElement('div');
    bottomPipe.classList.add('pipe');
    bottomPipe.style.height = `${bottomPipeHeight}px`;
    bottomPipe.style.bottom = `0px`;
    bottomPipe.style.left = `${gameContainer.clientWidth}px`;
    gameContainer.appendChild(bottomPipe);

    let pipePosition = gameContainer.clientWidth;
    const speed = 3 + level * 0.2; // faster with higher level

    const pipeInterval = setInterval(() => {
        if (isGameOver) {
            clearInterval(pipeInterval);
            return;
        }

        pipePosition -= speed;
        topPipe.style.left = pipePosition + 'px';
        bottomPipe.style.left = pipePosition + 'px';

        // Collision detection
        if (
            (pipePosition < 130 && pipePosition + pipeWidth > 100) &&
            (birdTop < topPipeHeight || birdTop + 30 > gameContainer.clientHeight - bottomPipeHeight)
        ) {
            gameOver();
        }

        // Update score when bird passes pipe
        if (!topPipe.passed && pipePosition + pipeWidth < 100) {
            topPipe.passed = true;
            score++;
            scoreDisplay.textContent = "Score: " + score;

            // Level up every 5 points
            if(score % 5 === 0 && level < maxLevel) {
                level++;
                levelDisplay.textContent = "Level: " + level;
            }

            // ✅ WIN CONDITION AT SCORE 10
            if(score >= 10) {
                alert("You win! Code: 256");
                location.reload();
            }
        }

        // Remove pipe if out of view
        if (pipePosition + pipeWidth < 0) {
            topPipe.remove();
            bottomPipe.remove();
            clearInterval(pipeInterval);
        }
    }, 20);
}

// Game over
function gameOver() {
    isGameOver = true;
    alert('Game Over! Score: ' + score);
    location.reload();
}

// Main game loop
function gameLoop() {
    if (!isGameOver) {
        birdVelocity += gravity;
        birdTop += birdVelocity;
        if (birdTop < 0) birdTop = 0;
        if (birdTop + 30 > gameContainer.clientHeight) {
            birdTop = gameContainer.clientHeight - 30;
            gameOver();
        }
        bird.style.top = birdTop + 'px';
    }
    requestAnimationFrame(gameLoop);
}

// Generate pipes every 2 seconds
setInterval(() => {
    if (!isGameOver) createPipe();
}, 2000);

gameLoop();
