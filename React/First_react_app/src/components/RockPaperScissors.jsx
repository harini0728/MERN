// import { useState } from "react";

// function RockPaperScissors() {
//     const options = ["Rock", "Paper", "Scissors"];//(array) more than one option

//     const [userChoice, setUserChoice] = useState("");
//     const [computerChoice, setComputerChoice] = useState("");
//     const [result, setResult] = useState("");//update the state

//     const playGame = (choice) => {
//         const computer = options[Math.floor(Math.random() * options.length)];//
//         setUserChoice(choice);
//         setComputerChoice(computer)

//         if (choice === computer) {
//             setResult("🤷🏻‍♀️Draw");
//         }
//         else if ((choice === "Rock" && computer === "Scissors") || (choice === "Pape" && computer === "Rock") || (choice === "Scissors" && computer === "Paper"))
//         {
//             setResult("🤩You Win!");
//         }
//       else{
//         setResult("😖You Lose!");
//       }
//     }

//     return (
//         <div style={{textAlign: "center"}}>
//             <h2>ROCK-PAPER-SCISSORS</h2>

//             <button onClick={() => playGame("Rock")}>Rock✊🏻 </button>
//             <button onClick={() => playGame("Paper")}>Paper🖐🏻</button>
//             <button onClick={() => playGame("Scissors")}>Scissors✌🏻</button>

//             <p>Your Choice: {userChoice}</p>
//             <p>Computer Choice: {computerChoice}</p>
//             <h2>{result}</h2>
//         </div>
//     );
// }
// export default  RockPaperScissors;
