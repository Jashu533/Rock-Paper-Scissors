let userScore = 0;
let compScore = 0;
let drawScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const resetBtn = document.querySelector("#reset-btn");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const drawScorePara = document.querySelector("#draw-score");

const userChoiceImg = document.querySelector("#user-choice-img");
const compChoiceImg = document.querySelector("#comp-choice-img");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const getImagePath = (choice) => {
  if (choice === "rock") return "./images/rock.png";
  if (choice === "paper") return "./images/images.jpeg";
  if (choice === "scissor") return "./images/scissor.jpeg";
  return "./images/question.png";
};

const drawGame = (userChoice, compChoice) => {
  drawScore++;
  drawScorePara.innerText = drawScore;
  msg.innerText = `Game Drawn! Both chose ${userChoice}`;
  msg.style.backgroundColor = "black";
  drawSound.play();
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
    winSound.play();
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
    loseSound.play();
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  // Set Images
  userChoiceImg.src = getImagePath(userChoice);
  compChoiceImg.src = getImagePath(compChoice);

  if (userChoice === compChoice) {
    drawGame(userChoice, compChoice);
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "scissor";
    } else if (userChoice === "paper") {
      userWin = compChoice === "rock";
    } else {
      userWin = compChoice === "paper";
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

// 🎯 Handle User Clicks
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

// 🔁 Reset Game
resetBtn.addEventListener("click", () => {
  userScore = compScore = drawScore = 0;
  userScorePara.innerText = "0";
  compScorePara.innerText = "0";
  drawScorePara.innerText = "0";
  userChoiceImg.src = "./images/question.png";
  compChoiceImg.src = "./images/question.png";
  msg.innerText = "Play your move";
  msg.style.backgroundColor = "black";
});
