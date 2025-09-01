function getComputerChoice(){
    let number = Math.floor(Math.random() * 3);
    if (number === 0){
        return 'Rock';
    } else if (number === 1){
        return 'Paper';
    }

    return 'Scissors';
}

function getHumanChoice(){
    let userChoice = prompt('Rock, Paper, or Scissors?');
    return userChoice;
}

function playRound(humanChoice, computerChoice){
    
}

let humanScore = 0;
let computerScore = 0;

const humanChoice = getComputerChoice();
const computerChoice = getComputerChoice();

playRound(humanChoice, computerChoice);