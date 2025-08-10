const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const letterEl = document.getElementById("letter");

let score = 0;
let timeLeft = 30;
let currentLetter = '';
let timer;
let start;

function getRandomLetter(){
  const code = Math.floor(Math.random() * 26) + 65;
  return String.fromCharCode(code);
}

function showNewLetter(){
  currentLetter = getRandomLetter();
  letterEl.textContent = currentLetter;
}


function startGame(){
  let score = 0;
  let timeLeft = 30; 
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  showNewLetter();
  
  start = setInterval(() => {
    showNewLetter();
  },2000)

  document.addEventListener('keydown', handleKeyPress);

  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if(timeLeft === 0){
      clearInterval(timer);
      clearInterval(start);
      document.removeEventListener('keydown', handleKeyPress);
      letterEl.textContent = "👇🏻";
    }
  }, 1000)
}


function handleKeyPress(e){
  if(e.key.toUpperCase() === currentLetter ){
    score++;
    scoreEl.textContent = score;
    showNewLetter();
  }
}

function restartGame(){
  clearInterval(timer);
  clearInterval(start);
  startGame();
}

startGame();

