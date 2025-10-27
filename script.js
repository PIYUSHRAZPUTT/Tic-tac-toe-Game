let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#rbtn");
let winner = document.querySelector("#winner");
// turn palyerO and playerX
let turnO = true;
let winnerPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      // for player O
      box.style.color = "#fcfbf9ff";
      box.innerText = "O";
      turnO = false;
      box.disabled = true;
    } else {
      // for player X
      box.style.color = "black";
      box.innerText = "X";
      turnO = true;
      box.disabled = true;
    }
    checkWinner();
  });
});
// for disabling boxes
const disabledBoxes=()=>{
    for(let box of boxes){
        box.disabled = true;
    }
};
// for enabling boxes
const enabledBoxes=()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText ="";
    }
};
const showWinner =(postValue1)=>{
    winner.innerHTML = `Congratulation the winner is ${postValue1}`;
    winner.classList.remove("hide");
    disabledBoxes();
    resetButton.innerText= "New Game";
}
const checkWinner = () => {
  for (let pattern of winnerPatterns) {
    let postValue1 = boxes[pattern[0]].innerText;
    let postValue2 = boxes[pattern[1]].innerText;
    let postValue3 = boxes[pattern[2]].innerText;

    if (postValue1 !== "" && postValue2 !== "" && postValue3 !== "") {
      if (postValue1 === postValue2 && postValue1 === postValue3) {
        showWinner(postValue1);
      }
    }
  }
};
const resetGame=()=>{
    turnO=true;
    enabledBoxes();
    winner.classList.add("hide");
    resetButton.innerText= "Reset Game";
}

resetButton.addEventListener('click',()=>{
    resetGame();
} )
