const wordContainer = document.getElementById('wordContainer');
const usedLettersElement = document.getElementById('usedLetters');
const startButton = document.getElementById('startButton');
const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modal-message');
const restartButton = document.getElementById('restartButton');
const usedLetterModal = document.getElementById('used-letter-modal');

let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');
ctx.canvas.width = 0;
ctx.canvas.height = 0;

//sirve para dibujar las partes del cuerpo
const bodyParts = [
    [4,2,1,1],
    [4,3,1,2],
    [3,5,1,1],
    [5,5,1,1],
    [3,3,1,1],
    [5,3,1,1]
];

// Variables para el juego
let selectedWord;
let usedLetters;
let mistakes;
let hits;

const addLetter = letter => {
    const letterElement = document.createElement('span');
    letterElement.innerHTML = letter.toUpperCase();
    usedLettersElement.appendChild(letterElement);
}

// Función para agregar partes del cuerpo
const addBodyPart = bodyPart => {
    ctx.fillStyle = '#fff'
    ctx.fillRect(...bodyPart);
}

// Función para manejar letras incorrectas
const wrongLetter = () =>{
    addBodyPart(bodyParts[mistakes]);
    mistakes++;
    if(mistakes === bodyParts.length) {
        endGame(false);
    } 
}

// Función para manejar el fin del juego
const endGame = (won) => {
    document.removeEventListener('keydown', letterEvent);
    if (won) {
        modalMessage.textContent = '¡Ganaste!';
    } else {
        modalMessage.textContent = '¡Perdiste! La palabra era: ' + selectedWord.join('');
    }
    modal.style.display = 'block';
}

// Función para manejar letras correctas
const correctLetter = letter => {
    const {children}= wordContainer;
    for(let i=0; i<children.length; i++){
        if(children[i].innerHTML === letter){
            children[i].classList.toggle('hidden');
            hits++;
        }
    }
    if(hits === selectedWord.length) {
        endGame(true);
    }
}

// Función para manejar letras incorrectas
const letterInput = letter => {
    if(selectedWord.includes(letter)){
        correctLetter(letter);
    }else{
      wrongLetter();
    }
    addLetter(letter);
    usedLetters.push(letter);
}

// Función para manejar eventos de teclado
const letterEvent = event => {
    let newLetter = event.key.toUpperCase();
    if (newLetter.match(/^[A-Z]$/)) {
        if (usedLetters.includes(newLetter)) {
            usedLetterModal.style.display = 'block';
            setTimeout(() => {
                usedLetterModal.style.display = 'none';
            }, 1000);
        } else {
            letterInput(newLetter);
        }
    }
};

// Función para dibujar las letras de la palabra
const drawWord=()=>{
    selectedWord.forEach(letter => {
        const letterElement = document.createElement('span');
        letterElement.innerHTML = letter.toUpperCase();
        letterElement.classList.add('letter');
        letterElement.classList.add('hidden');
        wordContainer.appendChild(letterElement);
    });
}

// Función para seleccionar una palabra aleatoria
const selectRandomWord = ()=>{
    let word = words[Math.floor((Math.random() * words.length))].toUpperCase();
    selectedWord = word.split('');
}

// Función para crear el arbol del ahorcado
const drawHangMan = () => {
    ctx.canvas.width = 120;
    ctx.canvas.height = 160;
    ctx.scale(20,20);
    ctx.clearRect(0,0, canvas.width, canvas.height);
    ctx.fillStyle = '#903920ff';
    ctx.fillRect(0,7,4,1);
    ctx.fillRect(1,0,1,8);
    ctx.fillRect(2,0,3,1);
    ctx.fillRect(4,1,1,1);
}

// Función para iniciar el juego
const startGame = () => {
    usedLetters = [];
    mistakes = 0;
    hits = 0;
    wordContainer.innerHTML = '';
    usedLettersElement.innerHTML = '';
    startButton.style.display = 'none';
    modal.style.display = 'none';
    drawHangMan();
    selectRandomWord();
    drawWord();
    document.addEventListener('keydown', letterEvent);
}

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);