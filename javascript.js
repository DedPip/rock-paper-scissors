// first we get a random number from any of the following: 1,2 & 3
// then we assign each to rock, paper or scissor
// and that's how we get one of the 3 values(rock, paper...) randomly

function getComputerChoice() {
  randNum = Math.floor(Math.random() * 3) + 1;
  if (randNum === 1) {return "rock"}
  else if (randNum === 2) {return "paper"}
  else if (randNum === 3) {return "scissor"}
  else {return "getComputerChoice is not working properly"}
}

// global variables added for each outcome because I wanted to use them in
// functions other than round like playRound

const youWin = "You win!";
const youLose = "You lose!";
const tie = "It's a tie!";

// we first recieve the two parameters
// we need to make playerSelection case-insensitive
// hence the use of playerSelectionLowerCase variable. 
// finally we write the return value for every possible outcome

function round(playerSelection, computerSelection) {

  let playerSelectionLowerCase = playerSelection.toLowerCase();

  if (playerSelectionLowerCase === computerSelection) {return tie }

  else if (playerSelectionLowerCase === "rock" && computerSelection === "paper")
  {return youLose + " Paper beats Rock"}
  
  else if (playerSelectionLowerCase === "rock" && computerSelection === "scissor")
  {return youWin + " Rock beats Scissor"}
  
  else if (playerSelectionLowerCase === "paper" && computerSelection === "rock")
  {return youWin + " Paper beats Rock"}

  else if (playerSelectionLowerCase === "paper" && computerSelection === "scissor")
  {return youLose + " Scissor beats Paper"}

  else if (playerSelectionLowerCase === "scissor" && computerSelection === "rock")
  {return youLose + " Rock beats Scissor"}

  else if (playerSelectionLowerCase === "scissor" && computerSelection === "paper")
  {return youWin + " Scissor beats Paper"} 
  
  else {return "round is not working properly"}
}

// this function plays a single round and returns the result as a string
//containing one of the following : loss, draw or win

function playRound(playerSelection) {
  
  let computerSelection = getComputerChoice();

  let roundResult = round(playerSelection, computerSelection);

  if (roundResult.includes(youLose)) {return "lost"}
  else if (roundResult.includes(tie)) {return "draw"}
  else if (roundResult.includes(youWin)) {return "won"}
  else {return "playRound function is not working properly"}
}

// 5 rounds are played and each are stored in a variable
// after all of them are played game results are shown
// game scores are given and match result is shown
let roundsPlayed = 0;
let roundsLost = 0;
let roundsWon = 0;
const h3 = document.querySelector('h3');
const rpsButtonsContainer = document.querySelector('.buttons');
const ul = document.querySelector('ul')
rpsButtonsContainer.addEventListener('click', (e) => {
  roundsPlayed++ 
  const buttonId = e.target.id;
  const roundResult = playRound(buttonId);
  const li = document.createElement('li');
  if (roundResult == 'draw') {
    li.textContent = "this round is a draw";
  }
  else {
    if (roundResult == 'won') roundsWon++;
    if (roundResult == 'lost') roundsLost++;
    li.textContent = `You ${roundResult} this round`;
  }
  ul.appendChild(li)
  if (roundsPlayed >= 5) {
    rpsButtonsContainer.parentNode.removeChild(rpsButtonsContainer);
    let matchResult = ''
    if (roundsLost > roundsWon) matchResult = 'lost'
    else if (roundsLost < roundsWon) matchResult = 'won'
    else matchResult = 'draw'

    if (matchResult == 'draw') h3.textContent = "It's a draw"
    else h3.textContent = `You ${matchResult}`
  }
})

