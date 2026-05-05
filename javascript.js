function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return 'rock';
    } else if (choice === 1) {
        return 'paper';
    } else if (choice === 2) {
        return 'scissors'
    }
}

function getHumanChoice() {
    let humanChoice = prompt('Choice: ');
    humanChoice = humanChoice.toLowerCase().trim()
    return humanChoice
}

function playRound(computerChoice, humanChoice) {
    if (computerChoice === humanChoice) {
        return console.log(`Draw! Computer score: ${computerScore} Human score: ${humanScore}`)
    } else if (
        (computerChoice === 'scissors' && humanChoice === 'paper') ||
        (computerChoice === 'rock' && humanChoice === 'scissors') ||
        (computerChoice === 'paper' && humanChoice === 'rock') 
    ) {
        computerScore++
        console.log(`Computer wins! Computer score: ${computerScore} Human score: ${humanScore}`)
    } else if (
        (humanChoice === 'scissors' && computerChoice === 'paper') ||
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') 
    ) {
        humanScore++
        console.log(`Human wins! Computer score: ${computerScore} Human score: ${humanScore}`)
    }   
}

let humanScore = 0;
let computerScore = 0;

playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());

if (computerScore > humanScore) {
    console.log(`Computer wins game!`);
    console.log(`Human score: ${humanScore}`);
    console.log(`Computer score: ${computerScore}`);
} else if (humanScore > computerScore) {
    console.log(`Human wins game!`);
    console.log(`Human score: ${humanScore}`);
    console.log(`Computer score: ${computerScore}`);
} else {
    console.log(`Draw!`);
    console.log(`Human score: ${humanScore}`);
    console.log(`Computer score: ${computerScore}`);
}