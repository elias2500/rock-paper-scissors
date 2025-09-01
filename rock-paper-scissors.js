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

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){
        let humanChoiceLowCase = humanChoice.toLowerCase();

        if (humanChoiceLowCase === 'rock' && computerChoice === 'paper'){
            computerScore = computerScore + 1;
            return 'You lose! Paper beats Rock';
        } else if (humanChoiceLowCase === 'rock' && computerChoice === 'scissors'){
            humanScore = humanScore + 1;
            return 'You win! Rock beats Scissors';
        } else if (humanChoiceLowCase === 'rock' && computerChoice === 'rock'){
            humanScore = humanScore + 1;
            computerScore = computerScore + 1;
            return 'Tie! You both picked Rock';
        } else if (humanChoiceLowCase === 'paper' && computerChoice === 'rock'){
            humanScore = humanScore + 1;
            return 'You win! Paper beats Rock';
        } else if (humanChoiceLowCase === 'paper' && computerChoice === 'scissors'){
            computerScore = computerScore + 1;
            return 'You lose! Scissors beat Paper';
        } else if (humanChoiceLowCase === 'paper' && computerChoice === 'paper'){
            humanScore = humanScore + 1;
            computerScore = computerScore + 1;
            return 'Tie! You both picked Paper';
        } else if (humanChoiceLowCase === 'scissors' && computerChoice === 'rock'){
            computerScore = computerScore + 1;
            return 'You lose! Rock beats Scissors';
        } else if (humanChoiceLowCase === 'scissors' && computerChoice === 'paper'){
            humanScore = humanScore + 1;
            return 'You win! Scissors beat Paper';
        } else {
            humanScore = humanScore + 1;
            computerScore = computerScore + 1;
            return 'Tie! You both picked Scissors';
        }
}

    for(let i=0; i<5; i++){
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        console.log(playRound(humanChoice, computerChoice));
    }

    if (humanScore > computerScore){
        return 'You are the winner!';
    } else if(humanScore < computerScore){
        return 'Sorry! You lost';
    } else {
        return 'It\'s a tie!'
    }
}

console.log(playGame());