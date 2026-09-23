const outcomes = ["rock", "paper", "scissors"];

function getComputerChoice() {
  const choice = outcomes[Math.floor(Math.random() * outcomes.length)];
  return choice;
}

function playRound(playerSelection, computerSelection) {}

function checkWinner(playerSelection, computerSelection) {
  if (playerSelection == computerSelection) {
    return "Tie";
  } else if (
    (playerSelection == "rock" && computerSelection == "scissors") ||
    (playerSelection == "paper" && computerSelection == "rock") ||
    (playerSelection == "scissors" && computerSelection == "paper")
  ) {
    return "Player";
  } else {
    return "Computer";
  }
}

getComputerChoice();
