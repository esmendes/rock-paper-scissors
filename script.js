console.log("Hello World");

function getComputerChoice(){
    const choice = Math.floor(Math.random() * 3);
  
    if (choice === 0) {
        return "rock"
    }
        else if (choice === 1){
            return "paper"
        }
        else
            return "scissors"
    }

    console.log(getComputerChoice());

function getHumanChoice(){
    const choice = prompt("Please enter rock, paper, or scissors:").toLowerCase();
    if (choice === "rock" || choice === "paper" || choice === "scissors" )
    return choice;
    else{alert("invalid choice, please try again"); return getHumanChoice();

    }
}


let humanScore = 0;
let computerScore = 0;

function playRound(){
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();

    if (humanSelection === computerSelection) 
        return "its a tie!";
    else if (
        (humanSelection === "rock" && computerSelection === "scissors") || (humanSelection === "paper" && computerSelection ==="rock") || (humanSelection === "scissors" && computerSelection === "paper")
    )
        {humanScore++;}
        else
        {computerScore++;}
}    
function playGame(){
    while (humanScore < 5 && computerScore < 5){
        playRound();
    }
    if (humanScore === 5){
        console.log("Congratulations! you win the game!")
    }else if (computerScore === 5){
        console.log("Sorry, you lose the game. Better Luck next time")
    }

}

playGame();