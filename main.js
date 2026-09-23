const outcomes = ["rock", "paper", "scissors"];

function getComputerChoice() {
  const choice = outcomes[Math.floor(Math.random() * outcomes.length)];
  return choice;
}

getComputerChoice();
