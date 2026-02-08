const winSound = new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/descent/gotitem.mp3');

let userScore = 0;
let compScore = 0;
let targetScore = 10; // First to target score wins the game

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const userScorePara = document.querySelector('#user-score');
const compScorePara = document.querySelector('#comp-score');

const genCompChoice = ()=>{
const options = ["rock","paper","scissor"];
const randindx = Math.floor(Math.random()*3);
return options[randindx];
};

const resetGame = () =>{
    userScore = 0;
    compScore = 0;
    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    msg.innerText = "Play Your Move";
    msg.style.backgroundColor = "white";
};

const drawGame = () =>{
    msg.innerText = "Game was draw!Play again.";
    msg.style.backgroundColor = "white";
};

const showWinner = (userWin,userChoice,compChoice) => {
    
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#7fe839c7";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#d22a2ae9";
    }
    // Check for Final Winner

    if (userScore === targetScore || compScore === targetScore) {

        if (userScore === targetScore) {
            winSound.currentTime = 0;
            winSound.play(); 
        }

        setTimeout(() => {
            alert(userScore === targetScore ? "Congrats You Are The Winner" : "Computer Won! Try Again.");
            resetGame();
        }, 200);
    }
};

const playGame = (userChoice)=>{
    // generate computer choice
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        // draw game
        drawGame();
    }else{
      let userWin = true;
      if(userChoice === "rock"){
      //scissors, paper
        userWin = compChoice === "paper" ? false : true;
      }else if (userChoice === "paper"){
      //rock, scissors
        userWin = compChoice === "scissor" ? false : true;
      }else{
      //rock, paper
        userWin = compChoice === "rock" ? false : true;
      }
      showWinner(userWin,userChoice,compChoice);
    }
};

  choices.forEach((choice) => {
   choice.addEventListener("click",() =>{
   const userChoice = choice.getAttribute("id");
   choices.forEach(c => c.style.transform = "scale(1)"); 
   choice.style.transform = "scale(1.2)";
   playGame (userChoice);

});
});

const resetBtn = document.querySelector('#resetBtn');
if(resetBtn) {
    resetBtn.addEventListener('click', resetGame);
}