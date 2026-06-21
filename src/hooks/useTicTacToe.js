import {React,useState} from "react";

const initialBoard=()=> Array(9).fill(null);

const useTicTacToe=()=>{
  const [board,setBoard]=useState(initialBoard());
  const [isXNext,setIsXNext]=useState(true);

   const PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  
  const calcWinner=(curr)=>{
    for(let i=0;i<PATTERNS.length;i++){
       const [a,b,c]=PATTERNS[i];
       if(curr[a] && curr[a]===curr[b] && curr[b]===curr[c])return `Winner is ${curr[a]}` ;
    }
    return false
  }
  
  const handleClick=(index)=>{
    const winner=calcWinner(board);
    if(winner  || board[index])return;
    if(isXNext===true){
      board[index]='X';
      setIsXNext(false)
      return board[index]
    }
    else{
      board[index]='O'
      setIsXNext(true)
      return board[index]
    }
    
  }
   
  const getStatus=()=>{
    const winner=calcWinner(board);
    if(winner)return winner;
    else if(isXNext===true)return "Turn of : X"
    else return "Turn of : O"
  }
  
  const reset=()=>{
    setBoard(initialBoard);
    setIsXNext(true);
  }
  
  return {board,handleClick,calcWinner,getStatus,reset}
}
export default useTicTacToe;
