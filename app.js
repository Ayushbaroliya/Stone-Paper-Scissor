  let mScore = document.querySelector("#mScore");
      let cScore = document.querySelector("#cScore");
      let userChoiceDisplay = document.querySelector("#userChoice");
      let compChoiceDisplay = document.querySelector("#computerChoice");
      let winnerDisplay = document.querySelector("#winner");

      let userScore = 0;
      let compScore = 0;

      const choices = ["Rock", "Paper", "Scissor"];

      let computerChoice = () => Math.floor(Math.random() * 3); // 0,1,2

      function playGame(user) {
         let comp = computerChoice();

         userChoiceDisplay.innerText = "You chose: " + choices[user];
         compChoiceDisplay.innerText = "Computer chose: " + choices[comp];

         if (user === comp) {
            winnerDisplay.innerText = "Result: It's a draw! 😁";
         } 
         else if (
            (user === 0 && comp === 2) || (user === 1 && comp === 0) || (user === 2 && comp === 1)
         ) {
            userScore++;
            mScore.innerText = "My score: " + userScore;
            winnerDisplay.innerText = "Result: You win! 🎉";
         } 
         else {
            compScore++;
            cScore.innerText = "Computer score: " + compScore;
            winnerDisplay.innerText = "Result: Computer wins! 😢";
         }
      }

  
      document.querySelector("#rock").addEventListener("click", () => playGame(0));
      document.querySelector("#paper").addEventListener("click", () => playGame(1));
      document.querySelector("#scissor").addEventListener("click", () => playGame(2));


      document.querySelector("#reset").addEventListener("click", () => {
         userScore = 0;
         compScore = 0;
         mScore.innerText = "My score: 0";
         cScore.innerText = "Computer score: 0";
         userChoiceDisplay.innerText = "You chose: ";
         compChoiceDisplay.innerText = "Computer chose: ";
         winnerDisplay.innerText = "Result: ";
});