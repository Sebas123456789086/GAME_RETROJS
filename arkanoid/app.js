const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')

//carga las imagenes del html
const $sprite = document.getElementById('sprite')
const $bricks = document.getElementById('bricks')

const modal = document.getElementById('modal');
const startButton = document.getElementById('startButton');

//es el tamaño del canvas
canvas.width = 448
canvas.height = 400

//variables del juego
let counter = 0

//variables de la pelota
const ballRadius = 4;

//posicion de la pelota
let x = canvas.width / 2
let y = canvas.height - 30

//velocidad de la pelota
let dx = 4
let dy = -4

//variables de la paleta
const paddleHeight = 10
const paddleWidth = 50

let paddleX = (canvas.width - paddleWidth) / 2
let paddleY = canvas.height - paddleHeight - 10

let rightPressed = false
let leftPressed = false

const PADDLE_SENSITIVITY = 7 //velocidad de la paleta

let isGameStarted = false;

//variable de los ladrillos 
const brickRowCount = 6;
const brickColumnCount = 13;
const brickWidth = 32
const brickHeight = 16
const brickPadding = 0
const brickOffsetTop = 80
const brickOffsetLeft = 16
const bricks = []

const BRICK_STATUS = {
    DESTROYED: 0,
    ACTIVE: 1,
}

for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [] //inicia array vacio
    for (let r = 0; r < brickRowCount; r++) {
        //calculamos la posicion a cada ladrillo
        const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft
        const brickY = r * (brickHeight + brickPadding) + brickOffsetTop
        //asignando un color aleatorio a cada ladrillo
        const random = Math.floor(Math.random() * 8)
        //guarda la informacion de cada ladrillo
        bricks[c][r] = {
            x: brickX,
            y: brickY,
            status: BRICK_STATUS.ACTIVE,
            color: random
        }
    }
}

//pinta la pelota en pantalla
function drawBall() {
    ctx.beginPath()//inicia el trazado
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2)
    ctx.fillStyle = 'white'
    ctx.fill()
    ctx.closePath()//finaliza el trazado
}

//dibuja la imagen segun donde se indique
function drawPaddle() {
    ctx.drawImage(
        $sprite,//imagen
        29,//posicion x de la imagen
        174,//posicion y de la imagen
        paddleWidth,//ancho de la imagen
        paddleHeight,//alto de la imagen
        paddleX,//posicion x en el canvas
        paddleY,//posicion y en el canvas
        paddleWidth,//ancho de la imagen en el canvas
        paddleHeight//alto de la imagen en el canvas
    )
}

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            const currentBrick = bricks[c][r]
            if (currentBrick.status === BRICK_STATUS.DESTROYED)
                continue;


            const clipX = currentBrick.color * 32

            ctx.drawImage(
                $bricks,
                clipX,
                0,
                brickWidth,
                brickHeight,
                currentBrick.x,
                currentBrick.y,
                brickWidth,
                brickHeight
            )
        }
    }
}

function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            const currentBrick = bricks[c][r]
            if (currentBrick.status === BRICK_STATUS.DESTROYED)
            continue;
            const isBallSameXAsBrick = 
            x > currentBrick.x &&
            x < currentBrick.x + brickWidth

            const isBallSameYAsBrick = 
            y > currentBrick.y &&
            y < currentBrick.y + brickHeight

            if (isBallSameXAsBrick && isBallSameYAsBrick) {
                dy = -dy
                currentBrick.status = BRICK_STATUS.DESTROYED
            }
        }
    }
}

//mueve la pelota
function ballMovement() {
    //rebota la pelota a los laterales
    if (
        x + dx > canvas.width - ballRadius ||//derecha
        x + dx < ballRadius                  //izquierda
    ) {
        dx = -dx
    }
    //rebota en la parte de arriba
    if (y + dy < ballRadius) {
        dy = -dy
    }
    //la pelota toca la pala
    const isBallSameXAsPaddle =
        x > paddleX &&
        x < paddleX + paddleWidth

    const isBallTaunchingPaddle =
        y + dy > paddleY

    if (isBallSameXAsPaddle && isBallTaunchingPaddle) {
        dy = -dy //cambia la direccion de la pelota
    } else if (y + dy > canvas.height - ballRadius) { //muere en la parte de abajo
        document.location.reload()
    }

    //movimientos de la pelota
    x += dx //mueve la pelota en x
    y += dy //mueve la pelota en y
}
//mueve la paleta
function paddleMovement() {
    if (rightPressed && paddleX < canvas.width - paddleWidth) {//hace que la paleta no salga del canvas
        paddleX += PADDLE_SENSITIVITY
    } else if (leftPressed && paddleX > 0) {//hace que la paleta no salga del canvas
        paddleX -= PADDLE_SENSITIVITY
    }
}

//limpia el canvas
function cleanCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
}

//
function initEvents() {
    document.addEventListener('keydown', keyDownHandler)
    document.addEventListener('keyup', keyUpHandler)

    //le ordena a la paleta a moverse segun la flecha
    function keyDownHandler(event) {
        const { key } = event
        if (key === 'Right' || key === 'ArrowRight') {
            rightPressed = true
        } if (key === 'Left' || key === 'ArrowLeft') {
            leftPressed = true
        }
    }
    function keyUpHandler(event) {
        const { key } = event
        if (key === 'Right' || key === 'ArrowRight') {
            rightPressed = false
        }
        if (key === 'Left' || key === 'ArrowLeft') {
            leftPressed = false
        }
    }
}

function draw() {
    cleanCanvas()

    // Dibuja los elementos estáticos en pantalla
    drawPaddle()
    drawBricks()
    drawBall()

    // Lógica del juego
    if (isGameStarted) {
        // Movimiento
        ballMovement()
        paddleMovement()
        // Colisiones
        collisionDetection()
    }

    window.requestAnimationFrame(draw)
}

function main() {
    initEvents()
    drawTitle($sprite);

    startButton.addEventListener('click', () => {
        isGameStarted = true;
        modal.style.display = 'none';
    });

    draw(); // Inicia el bucle de renderizado
}

// Espera a que la imagen del sprite se cargue antes de iniciar el juego
if ($sprite.complete) {
    main();
} else {
    $sprite.addEventListener('load', main);
}