let buttons = document.querySelectorAll(".button-option");
let popup = document.querySelector(".popup");
let message = document.getElementById("message");
let newGame = document.getElementById("new-game");
let restart = document.getElementById("restart");

let modeSelection = document.getElementById("mode-selection");
let friendBtn = document.getElementById("friend-mode");
let aiBtn = document.getElementById("ai-mode");
let board = document.getElementById("game-container");

let xTurn = true;
let count = 0;
let aiMode = false;

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function checkWin() {
  for (let p of wins) {
    let [a,b,c] = p;
    if (
      buttons[a].innerText &&
      buttons[a].innerText === buttons[b].innerText &&
      buttons[a].innerText === buttons[c].innerText
    ) {
      endGame(`${buttons[a].innerText} Wins 🎉`);
      return;
    }
  }
  if (count === 9) endGame("It's a Draw 😎");
}

function endGame(text) {
  message.innerHTML = text;
  popup.classList.remove("hide");
  buttons.forEach(b => b.disabled = true);
}

function reset() {
  buttons.forEach(b => {
    b.innerText = "";
    b.disabled = false;
  });
  xTurn = true;
  count = 0;
  popup.classList.add("hide");
}

function aiMove() {
  let empty = [];
  buttons.forEach((b,i)=>{ if(!b.innerText) empty.push(i); });
  let move = empty[Math.floor(Math.random()*empty.length)];
  buttons[move].innerText = "O";
  buttons[move].disabled = true;
  count++;
  checkWin();
  xTurn = true;
}

buttons.forEach((btn,i)=>{
  btn.addEventListener("click",()=>{
    if(btn.innerText) return;
    btn.innerText = xTurn ? "X" : "O";
    btn.disabled = true;
    count++;
    checkWin();

    if(aiMode && xTurn && count<9){
      xTurn=false;
      setTimeout(aiMove,400);
    } else {
      xTurn = !xTurn;
    }
  });
});

friendBtn.onclick = () => {
  aiMode = false;
  startGame();
};
aiBtn.onclick = () => {
  aiMode = true;
  startGame();
};

function startGame(){
  reset();
  modeSelection.classList.add("hide");
  board.classList.remove("hide");
  restart.classList.remove("hide");
}

restart.onclick = reset;
newGame.onclick = () => location.reload();
