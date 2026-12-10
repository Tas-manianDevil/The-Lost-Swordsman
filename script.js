// Enter Button
const enterButton = document.getElementById("enter-button");
const profileSection = document.getElementById("profile");
const profileLayout = document.querySelector(".profile-layout");

enterButton.addEventListener("click", () => {
    profileLayout.classList.add("revealed");
    profileSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Find the three sword buttons
const swordButtons = document.querySelectorAll(".sword");

// Find the paragraph where the message will appear
const swordMessage = document.getElementById("sword-message");

// The secret messages for each sword
const swordMessages = [
    "First blade: A swordsman who somehow gets lost on a straight road is debatably cool.",
    "Second blade: But he's nowhere near as cool as the one who wields Omen's abilities with utter precision.",
    "Third blade: Somehow, I got lucky enough to find him, and I'll never take that luck for granted :)"
];

// Make each sword respond when clicked
swordButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const swordNumber = Number(button.dataset.sword);

        // Fade out the current message
        swordMessage.classList.add("fade");

        // Change the message after the fade
        setTimeout(() => {
            swordMessage.textContent = swordMessages[swordNumber];
            swordMessage.classList.remove("fade");
        }, 250);

        // Remove the selected style from every sword
        swordButtons.forEach((sword) => {
            sword.classList.remove("selected");
        });

        // Highlight the clicked sword
        button.classList.add("selected");
    });
});

const gameButton = document.getElementById("game-button");
const gameResult = document.getElementById("game-result");

let gameActive = false;
let startTime;
let countdownTimer;
let waitingForSignal = false;

gameButton.addEventListener("click", () => {
    if (gameActive) {
        const reactionTime = Date.now() - startTime;
        if (reactionTime < 250) {
            gameResult.textContent = `Lightning fast!? ${reactionTime} ms. Is this Omen-level precision, or did you just get lucky?`;
    } else if (reactionTime < 400) {
            gameResult.textContent = `Not bad, swordsman! ${reactionTime} ms.`;
    } else {
            gameResult.textContent = `${reactionTime} ms... did you get lost, or maybe your smokes got in the way?`;
}
        gameActive = false;
        gameButton.classList.remove("strike-ready");
        gameButton.textContent = "Play again?";
    } else if (waitingForSignal) {
        clearTimeout(countdownTimer);
        gameResult.textContent = "FALSE START?! Patience, my dear swordsman.";
        waitingForSignal = false;
        gameButton.classList.remove("strike-ready");
        gameButton.textContent = "Try again :)";
    } else {
        gameActive = false;
        waitingForSignal = true;
        gameButton.classList.remove("strike-ready");gameResult.textContent = "Get ready";
        gameButton.textContent = "Wait...";
        const randomDelay = Math.floor(Math.random() * 3000) + 2000;
        countdownTimer = setTimeout(() => {
            gameActive = true;
            waitingForSignal = false;
            startTime = Date.now();
            gameResult.textContent = "NOW!";
            gameButton.textContent = "STRIKE";
            gameButton.classList.add("strike-ready");
        }, randomDelay);
    }
});

const compassButton = document.getElementById("compass-button");
const compassMessage = document.getElementById("compass-message");

compassButton.addEventListener("click", () => {
    compassMessage.textContent = "Somehow, this compass is still more directionally gifted than Zoro.";
    compassMessage.classList.add("visible");
});