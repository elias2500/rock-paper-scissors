function getComputerChoice(){
    let number = Math.floor(Math.random() * 3);
    if (number === 0){
        return 'rock';
    } else if (number === 1){
        return 'paper';
    }

    return 'scissors';
}

function getHumanChoice(){
    let userChoice = prompt('Rock, Paper, or Scissors?');
    return userChoice;
}

function playRound(humanChoice, computerChoice){
    let humanChoiceLowCase = humanChoice.toLowerCase();

    if (humanChoiceLowCase === 'rock' && computerChoice === 'paper'){
        return 'You lose! Paper beats Rock';
    } else if (humanChoiceLowCase === 'rock' && computerChoice === 'scissors'){
        return 'You win! Rock beats Scissors';
    } else if (humanChoiceLowCase === 'rock' && computerChoice === 'rock'){
        return 'Tie! You both picked Rock';
    } else if (humanChoiceLowCase === 'paper' && computerChoice === 'rock'){
        return 'You win! Paper beats Rock';
    } else if (humanChoiceLowCase === 'paper' && computerChoice === 'scissors'){
        return 'You lose! Scissors beat Paper';
    } else if (humanChoiceLowCase === 'paper' && computerChoice === 'paper'){
        return 'Tie! You both picked Paper';
    } else if (humanChoiceLowCase === 'scissors' && computerChoice === 'rock'){
        return 'You lose! Rock beats Scissors';
    } else if (humanChoiceLowCase === 'scissors' && computerChoice === 'paper'){
        return 'You win! Scissors beat Paper';
    } else {
        return 'Tie! You both picked Scissors';
    }
}

let humanScore = 0;
let computerScore = 0;

const humanChoice = getHumanChoice();
const computerChoice = getComputerChoice();

console.log(playRound(humanChoice, computerChoice));