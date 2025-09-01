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

console.log(getHumanChoice());