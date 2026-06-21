import "./App.css";
import useState from "react";
import useTicTacToe from "./hooks/useTicTacToe.js";

function App() {
  const { board, handleClick, calcWinner, getStatus, reset } = useTicTacToe();
  
  return (
    <div className="game">
      
      <div className="status">{getStatus()}</div>
      
      <button className="reset-button" onClick={reset}>
        Reset
      </button>
      
      <div className="board">
        {board.map((_,index) => {
          return (
            <button className="cell" key={index} onClick={()=>handleClick(index)}>
              {board[index]}
            </button>
          );
        })}
      
      </div>
    </div>
  );
}

export default App;
