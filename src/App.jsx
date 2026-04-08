import { useState } from "react"
import "./App.css" // Keep your styles here

function App(){
  let [userScore,seUserScore]=useState(0)
  let [computerScore,setComputerScore]=useState(0)
  let [hmm,sethmm]=useState("");
  let [aaa,setaaa]=useState("");

  let [round, setRound] = useState(0);
  let [message, setMessage] = useState("Let's Play!");

  // Keep your exact logic here
  let handleClick=(_userMove)=>{
    return ()=>{
      let _computerMove="" ;
      let _userScore = userScore ;
      let _computerScore = computerScore ;

      let randomNumber = Math.random()
      if (randomNumber<0.36){
          _computerMove="ROCK"
      }else if (randomNumber<0.68){
          _computerMove="PAPER"
      }else{
          _computerMove="SCISSOR"
      }

      if (_userMove==_computerMove){
        setMessage("It's a Tie!")
      }else if ((_computerMove=="ROCK" && _userMove=="PAPER")||
                (_computerMove=="SCISSOR" && _userMove=="ROCK")||
                (_computerMove=="PAPER" && _userMove=="SCISSOR")){
                    _userScore++
                    setMessage("You Won this round!")
                }
      else{
        _computerScore++
        setMessage("Computer Won this round!")
      }

      sethmm(_userMove)
      setaaa(_computerMove)
      setComputerScore(_computerScore)
      seUserScore(_userScore)
      setRound(round + 1)
    }
  }

  // Reset featuree
const resetGame = () => {
    seUserScore(0)
    setComputerScore(0)
    sethmm("")
    setaaa("")
    setRound(0)
    setMessage("Let's Play!")
  }

  return (
  <div className="main-wrapper">
    {/* Increased size of game-card to fit everything */}
    <div className="game-card large">
      <h1 className="title">Rock Paper Scissors</h1>
      
      {/* Round Tracker */}
      <div className="round-tag">Round: {round}</div>

      <div className="score-board">
        <div className="score">
          <span className="label">COMPUTER</span>
          <span className="number">{computerScore}</span>
        </div>
        <div className="divider">:</div>
        <div className="score">
          <span className="label">USER</span>
          <span className="number">{userScore}</span>
        </div>
      </div>

      {/* WINNER MESSAGE DISPLAY */}
      <div className="message-display">{message}</div>

      <div className="battle-field">
        <div className="move-box">
          <div className="move-text">{aaa || "?"}</div>
          <p>Computer</p>
        </div>
        <div className="vs-circle">VS</div>
        <div className="move-box">
          <div className="move-text">{hmm || "?"}</div>
          <p>You</p>
        </div>
      </div>

      <div className="controls">
        <button className="btn rock" onClick={handleClick("ROCK")}>ROCK</button>
        <button className="btn paper" onClick={handleClick("PAPER")}>PAPER</button>
        <button className="btn scissor" onClick={handleClick("SCISSOR")}>SCISSOR</button>
      </div>

      {/* Feature: Reset Button */}
      <button className="reset-btn" onClick={resetGame}>RESET GAME</button>
    </div>
  </div>)
}
export default App