//elementos html
const board = document.getElementById('board');
const scoreBoard = document.getElementById('scoreBoard');
const startButton = document.getElementById('start');
const gameOverSign = document.getElementById('gameOver');

//configuración del juego
const boardSize = 10;
const gameSpeed = 200;
const squareTypes = {
    emptySquare: 0,
    snakeSquare: 1,
    foodSquare: 2
};

//direcciones del movimiento
const directions = {
    ArrowUp: -10,
    ArrowDown: 10,
    ArrowLeft: -1,
    ArrowRight: 1
};

//Game variables
let snake;
let score;
let direction;
let boardSquares;
let moveInterval;
let snakeElements = [];
let foodElement;

//sirve para posicionar los elementos en el tablero
const positionElement = (element, square) => {
    const row = Math.floor(square / 10);
    const col = square % 10;
    element.style.top = `${row * 10}%`;
    element.style.left = `${col * 10}%`;
};

//dibuja la serpiente en el tablero
const drawSnake = () => {
    snake.forEach((square, index) => {
        positionElement(snakeElements[index], square);
    });
};

//crea un nuevo cuadrado en el tablero
const createSquare = (square, type) => {
    const element = document.createElement('div');
    element.className = `square ${type}`;
    board.appendChild(element);
    positionElement(element, square);
    return element;
};

//mueve la serpiente en el tablero
const moveSnake = () => {
    const newSquare = Number(snake[snake.length - 1]) + directions[direction];
    const [row, column] = String(newSquare).padStart(2, '0').split('').map(Number);

    if (
        newSquare < 0 ||
        newSquare >= boardSize * boardSize ||
        (direction === 'ArrowRight' && column === 0) ||
        (direction === 'ArrowLeft' && column === 9) ||
        boardSquares[row][column] === squareTypes.snakeSquare
    ) {
        return gameOver();
    }

    const foodEaten = boardSquares[row][column] === squareTypes.foodSquare;

    if (foodEaten) {
        snake.push(newSquare);
        boardSquares[row][column] = squareTypes.snakeSquare;
        snakeElements.push(createSquare(newSquare, 'snakeSquare'));
        addFood();
    } else {
        const tail = snake.shift();
        const [tailRow, tailCol] = String(tail).padStart(2, '0').split('').map(Number);
        boardSquares[tailRow][tailCol] = squareTypes.emptySquare;

        snake.push(newSquare);
        boardSquares[row][column] = squareTypes.snakeSquare;

        const tailElement = snakeElements.shift();
        snakeElements.push(tailElement);
    }

    drawSnake();
};

//agrega comida al tablero
const addFood = () => {
    score++;
    updateScore();
    createRandomFood();
};

//fin del juego
const gameOver = () => {
    gameOverSign.style.display = 'block';
    clearInterval(moveInterval);
    startButton.disabled = false;
};

//cambia la dirección de la serpiente
const setDirection = newDirection => {
    direction = newDirection;
};

//cambia la dirección de la serpiente
const directionEvent = key => {
    switch (key.code) {
        case 'ArrowUp':
            if (direction !== 'ArrowDown') setDirection('ArrowUp');
            break;
        case 'ArrowDown':
            if (direction !== 'ArrowUp') setDirection('ArrowDown');
            break;
        case 'ArrowLeft':
            if (direction !== 'ArrowRight') setDirection('ArrowLeft');
            break;
        case 'ArrowRight':
            if (direction !== 'ArrowLeft') setDirection('ArrowRight');
            break;
    }
};

//crea un nuevo alimento en el tablero
const createRandomFood = () => {
    const emptySquares = [];
    for (let i = 0; i < boardSize; i++) {
        for (let j = 0; j < boardSize; j++) {
            if (boardSquares[i][j] === squareTypes.emptySquare) {
                emptySquares.push(i * 10 + j);
            }
        }
    }


    const randomIndex = Math.floor(Math.random() * emptySquares.length);
    const randomSquare = emptySquares[randomIndex];
    const [row, col] = String(randomSquare).padStart(2, '0').split('').map(Number);
    boardSquares[row][col] = squareTypes.foodSquare;

    if (!foodElement) {
        foodElement = createSquare(randomSquare, 'foodSquare');
    } else {
        positionElement(foodElement, randomSquare);
    }
};

//actualiza la puntuación
const updateScore = () => {
    scoreBoard.innerText = score;
};

//inicializa el juego
const setGame = () => {
    snake = [0, 1, 2, 3];
    score = snake.length;
    direction = 'ArrowRight';
    boardSquares = Array.from(Array(boardSize), () => new Array(boardSize).fill(squareTypes.emptySquare));
    board.innerHTML = '';
    snakeElements = [];
    foodElement = null;

    snake.forEach(square => {
        const [row, col] = String(square).padStart(2, '0').split('').map(Number);
        boardSquares[row][col] = squareTypes.snakeSquare;
    });

    snake.forEach(square => {
        snakeElements.push(createSquare(square, 'snakeSquare'));
    });
};

//inicia el juego
const startGame = () => {
    setGame();
    gameOverSign.style.display = 'none';
    startButton.disabled = true;
    updateScore();
    createRandomFood();
    document.addEventListener('keydown', directionEvent);
    moveInterval = setInterval(moveSnake, gameSpeed);
};

startButton.addEventListener('click', startGame);