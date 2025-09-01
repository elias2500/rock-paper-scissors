function getComputerChoice(){
    let number = Math.floor(Math.random() * 3);
    if (number === 0){
        return 'rock';
    } else if (number === 1){
        return 'paper';
    }

    return 'scissors';
}

console.log(getComputerChoice());