
let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
const message = document.getElementById("message");
const moves = document.getElementById("moves");

const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.getElementById("reset-btn");

function playGame(playerChoice) {
    // Computer selects a random choice
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];

    // Display both choices
    moves.textContent =
        `You: ${playerChoice.toUpperCase()} | Computer: ${computerChoice.toUpperCase()}`;

    // Check the winner
    if (playerChoice === computerChoice) {
        message.textContent = "It's a Draw! 🤝";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        message.textContent = "You Win! 🎉";
    } else {
        computerScore++;
        message.textContent = "Computer Wins! 💻";
    }

    // Update the scores
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}

// Listen for clicks on the three choices
choiceButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice);
    });
});

// Reset scores and messages
resetButton.addEventListener("click", function() {
    playerScore = 0;
    computerScore = 0;

    playerScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;
    message.textContent = "Make your first move!";
    moves.textContent = "You: — | Computer: —";
});
