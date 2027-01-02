let humanChoice, computerChoice, humanScore = 0, computerScore = 0, play = false, pause = false;
let getRandomInt = max => Math.floor(Math.random() * max) + 1;

let getComputerChoice = () => {
    let num = getRandomInt(3);
    switch(num){
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
    }
}

const buttons = document.querySelector(".buttons");
const choices = buttons.querySelectorAll(".choice");
const start = buttons.querySelector("#start");
const stop = buttons.querySelector("#stop");

const container = document.querySelector("#result");
const singleRound = container.querySelector("#single-round");
const scoreBoard = container.querySelector("#score-board");
const finalResult = document.createElement("h1");
container.appendChild(finalResult);

start.addEventListener("click", () => {
    if (play) return;
    play = true;
    if (!pause){
        humanScore = 0;
        computerScore = 0;
        singleRound.textContent = '';
        scoreBoard.textContent = '';
        finalResult.textContent = '';
    }
    else pause = false;
});

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        if (!play) return;
        computerChoice = getComputerChoice();
        playRound(choice.id, computerChoice);
    });
});

stop.addEventListener("click", () => {
    if (!play) return;
    play = false;
    pause = true;
})

function playRound(humanChoice, computerChoice) {

    if (humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "paper" && computerChoice === "rock" || humanChoice === "scissors" && computerChoice === "paper") {
        humanScore += 1;
        singleRound.textContent = `Congrats! Your ${humanChoice} beats Computer's ${computerChoice}.`;
    }
    else if (humanChoice === computerChoice) {
        singleRound.textContent = `It's a tie! You both chose ${humanChoice}.`;
    }
    else {
        computerScore += 1;
        singleRound.textContent = `So sad! Your ${humanChoice} loses to Computer's ${computerChoice}.`;
    }

    scoreBoard.textContent = `Scores for human: ${humanScore} | Scores for computer: ${computerScore}.`

    if (humanScore >= 5 || computerScore >= 5){
        play = false;
        
        let finalResultText = 
        humanScore > computerScore 
        ? 
        "You win! You achieved 5 wins!"
        :
        "You lose! Computer achieved 5 wins!";

        finalResultText += " The game has ended! Click start to replay!"
        finalResult.textContent = finalResultText;
        return;
    }
}