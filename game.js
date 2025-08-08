const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight * 0.75;

let box = 20;
let snake, direction, food, score, eatCount, speed, gameLoop;

function initGame() {
    snake = [{x: 10 * box, y: 10 * box}];
    direction = "RIGHT";
    food = spawnFood();
    score = 0;
    eatCount = 0;
    speed = 200;

    document.getElementById("score").innerText = "Score: " + score;
    document.getElementById("gameOverPopup").style.display = "none";

    clearInterval(gameLoop);
    gameLoop = setInterval(draw, speed);
}

// Kontrol keyboard
document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// Kontrol analog
document.querySelector(".up").onclick = () => { if (direction !== "DOWN") direction = "UP"; };
document.querySelector(".down").onclick = () => { if (direction !== "UP") direction = "DOWN"; };
document.querySelector(".left").onclick = () => { if (direction !== "RIGHT") direction = "LEFT"; };
document.querySelector(".right").onclick = () => { if (direction !== "LEFT") direction = "RIGHT"; };

// Swipe kontrol
let startX, startY;
document.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});
document.addEventListener("touchend", e => {
    let dx = e.changedTouches[0].clientX - startX;
    let dy = e.changedTouches[0].clientY - startY;

    if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0 && direction !== "LEFT") direction = "RIGHT";
        else if (dx < 0 && direction !== "RIGHT") direction = "LEFT";
    } else {
        if (dy > 0 && direction !== "UP") direction = "DOWN";
        else if (dy < 0 && direction !== "DOWN") direction = "UP";
    }
});

function spawnFood() {
    return {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
}

function draw() {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "lime";
    for (let i = 0; i < snake.length; i++) {
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    let newHead = {x: headX, y: headY};

    // Cek makan
    if (headX === food.x && headY === food.y) {
        score++;
        eatCount++;
        document.getElementById("score").innerText = "Score: " + score;

        let coins = parseInt(localStorage.getItem("coins") || 0);
        localStorage.setItem("coins", coins + 1);

        if (eatCount % 3 === 0) {
            let msg = document.getElementById("message");
            msg.style.display = "block";
            setTimeout(() => msg.style.display = "none", 1500);
        }

        if (speed > 60) {
            speed -= 10;
            clearInterval(gameLoop);
            gameLoop = setInterval(draw, speed);
        }

        food = spawnFood();
    } else {
        snake.pop();
    }

    // Game over
    if (headX < 0 || headY < 0 || headX >= canvas.width || headY >= canvas.height || collision(newHead, snake)) {
        clearInterval(gameLoop);
        document.getElementById("gameOverPopup").style.display = "block";
    }

    snake.unshift(newHead);
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) return true;
    }
    return false;
}

// Tombol popup
document.querySelector(".menuBtn").onclick = () => {
    window.location.href = "index.html";
};
document.querySelector(".retryBtn").onclick = () => {
    initGame();
};

// Mulai game
initGame();
