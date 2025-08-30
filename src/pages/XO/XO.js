import { useState } from "react";
import "./XO.css"
import { Link } from "react-router-dom";



export default function Profile() {
 
    let [board, setBoard] = useState([``, ``, ``, ``, ``, ``, ``, ``, ``]);
    let [winCombination, setWinCombination] = useState([]);
    let [history, setHistory] = useState([]);
  
    
  
  
    let [turn, setTurn] = useState(false);
  
    function add(myInd) {
      if(winCombination.length == 0){
  
        let newBoard = board.map((val, ind) => {
          if (ind === myInd && val == ``) {
            setTurn(!turn);
            return turn ? "O" : `X`;
          } else {
            return val;
          } 
        });
    
        if (
          newBoard[0] &&
          newBoard[0] === newBoard[1] &&
          newBoard[1] === newBoard[2]
        ) {
          setWinCombination([0, 1, 2]);
          console.log(winCombination);
        } else if (
          newBoard[3] &&
          newBoard[3] === newBoard[4] &&
          newBoard[4] === newBoard[5]
        ) {
          setWinCombination([3, 4, 5]);
        }else if(
          newBoard[6] &&
          newBoard[6] === newBoard[7] &&
          newBoard[7] === newBoard[8]
        ){
          setWinCombination([6,7,8])
        }else if(
          newBoard[0] &&
          newBoard[0] === newBoard[4] &&
          newBoard[4] === newBoard[8]
        ){
          setWinCombination([0,4,8])
        }else if(
          newBoard[2] &&
          newBoard[2] === newBoard[4] &&
          newBoard[4] === newBoard[6]
        ){
          setWinCombination([2,4,6])
        }else if(
          newBoard[3] &&
          newBoard[3] === newBoard[4] &&
          newBoard[4] === newBoard[5]
        ){
          setWinCombination([3,4,5])
        }else if(
          newBoard[6] &&
          newBoard[6] === newBoard[7] &&
          newBoard[7] === newBoard[8]
        ){
          setWinCombination([0,4,8])
        }else if (
          newBoard[0] &&
          newBoard[0] === newBoard[3] &&
          newBoard[3] === newBoard[6]
        ){
          setWinCombination([0,3,6])
        } else if(
          newBoard[2] && 
          newBoard[2] === newBoard[5] &&
          newBoard [2] === newBoard[8]
        ){
          setWinCombination([2,5,8])
        } else if(

          newBoard[1] &&
          newBoard[1] === newBoard[4] &&
          newBoard [1] === newBoard[7]
        ){
          setWinCombination([1,4,7])
        }
        
        
        
        setBoard(newBoard);
        setHistory([...history, newBoard]);
        console.log(history);
      }
      
      
    }
  
    return (
      <div className="board">
        {board.map((val, ind) => {
          return (
            <div key={ind}onClick={() => {add(ind);}}className={winCombination.includes(ind) ? `box win` : `box`}>{val}</div>
            );
          })}
          <h2 className="nm">{ winCombination.length === 0 && `Next Move: ${turn ? "O" : `X`}`}</h2>
  
  
          <button onClick={restart} className="res">restart</button>
  
          <ol>
          {winCombination.length === 0 ? history.map((val, ind) => {
            console.log(val);
            return (
              <li>
                <button  className="move"
                 onClick={() => currentMove(val)}>
                  go to move {ind + 1}
                </button>
              </li>
            );
          }):null}
        </ol>
        <Link to="/Profile">
        <button > Go to Main</button>
          </Link>
      </div>
    );
  
    
    function restart(){
      setBoard( [``, ``, ``, ``, ``, ``, ``, ``, ``])
    setWinCombination([])
    setHistory([])
    }
   
    function currentMove(current) {
      setBoard(current);
    } 
    }    