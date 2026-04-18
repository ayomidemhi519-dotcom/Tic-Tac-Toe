let mode = "easy";
const clickSound = new Audio("https://www.soundjay.com/button/sounds/button-16.mp3");
const winSound = new Audio("https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3");
let xScore = 0;
let oScore = 0;
let board = ["","","","","","","","",""];
let gameActive = true;

const statusText = document.getElementById("status");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];
function setMode(selectedMode){
  mode = selectedMode;
  resetGame();
  statusText.innerText = `Mode: ${mode.toUpperCase()} - Your turn (X)`;
}
function easyAI(){
  let empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
  return empty[Math.floor(Math.random() * empty.length)];
}

function hardAI(){

  // WIN
  for(let i=0;i<9;i++){
    if(board[i]===""){
      board[i]="O";
      if(isWinning(board,"O")){
        board[i]="";
        return i;
      }
      board[i]="";
    }
  }

  // BLOCK
  for(let i=0;i<9;i++){
    if(board[i]===""){
      board[i]="X";
      if(isWinning(board,"X")){
        board[i]="";
        return i;
      }
      board[i]="";ti
    }
  }

  // CENTER
  if(board[4]==="") return 4;

  // RANDOM
  return easyAI();
}
function isWinning(b, player){
  return winPatterns.some(pattern =>
    pattern.every(i => b[i] === player)
  );
}
// PLAYER CLICK
function makeMove(cell, index){
  if(board[index] !== "" || !gameActive) return;
  clickSound.play();

  board[index] = "X";
  cell.innerText = "X";

  if(checkWinner()) return;

  statusText.innerText = "AI thinking...";
  setTimeout(aiMove, 500);
}

// AI MOVE
function aiMove(){
  let empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);

  if(empty.length === 0) return;

  let move;

  if(mode === "easy"){
    move = easyAI();
  } else {
    move = hardAI();
  }

  board[move] = "O";
  document.querySelectorAll(".cell")[move].innerText = "O";

  if(checkWinner()) return;

  statusText.innerText = "Your turn (X)";
}

// CHECK WINNER
function checkWinner(){
  for(let pattern of winPatterns){
    let [a,b,c] = pattern;
    winSound.play();
if(board[a] && board[a] === board[b] && board[a] === board[c]){

  highlightWin([a,b,c]);

  if(board[a] === "X"){
    xScore++;
    document.getElementById("xScore").innerText = xScore;
  } else {
    oScore++;
    document.getElementById("oScore").innerText = oScore;
  }

  statusText.innerText = `🎉 ${board[a]} wins!`;
  gameActive = false;
  return true;
}
  }

  if(!board.includes("")){
    statusText.innerText = "😮 Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

// HIGHLIGHT WIN
function highlightWin(indices){
  const cells = document.querySelectorAll(".cell");
  indices.forEach(i => cells[i].classList.add("win"));
}

// RESET
function resetGame(){
  board = ["","","","","","","","",""];
  gameActive = true;

  statusText.innerText = "Your turn (X)";

  document.querySelectorAll(".cell").forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("win");
  });
}