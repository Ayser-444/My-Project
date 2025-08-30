import { useState } from "react";
import "./Calc.css"
import { Link } from "react-router-dom";

function Exp() {
  const [display, setDisplay] = useState(``);
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  const symbols = [`+`, `-`, `/`, `*`,];


  function AC (){
    setDisplay(``)
  }
  


  function minus(){
    
      setDisplay(display.slice(0,display.length-1))
    
  }
  
  function write(symb) {

    setDisplay( `` + display + symb);
    
  }

  function writeEvent(symb){
    if(symbols.includes(display[display.length-1])){
      setDisplay(``+ display.slice(0,display.length-1) + symb)
      }else{
        setDisplay(`` + display + symb)
      }
  }

  function equal() {

   if(display && symbols.includes(display[display.length-1]) ){
    alert(`normal gri`)
   }else{
    setDisplay(eval(display))
   }

   
  }

  return (
    <div>
      <div className="calc">
        <div className="display">{display}</div>
        <div className="buttons">
          {numbers
            ? numbers.map((val,ind) => {
                return <button key={ind} onClick={() => write(val)}>{val}</button>;
              })
            : `no items`}
          {symbols.map((val,ind) => {
            return <button key={ind} onClick={() => writeEvent(val)}>{val}</button>;
          })}
          <button onClick={equal}>=</button>
          <button onClick={minus}>
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="currentColor" className="bi bi-backspace-fill" viewBox="0 0 16 16">
  <path d="M15.683 3a2 2 0 0 0-2-2h-7.08a2 2 0 0 0-1.519.698L.241 7.35a1 1 0 0 0 0 1.302l4.843 5.65A2 2 0 0 0 6.603 15h7.08a2 2 0 0 0 2-2zM5.829 5.854a.5.5 0 1 1 .707-.708l2.147 2.147 2.146-2.147a.5.5 0 1 1 .707.708L9.39 8l2.146 2.146a.5.5 0 0 1-.707.708L8.683 8.707l-2.147 2.147a.5.5 0 0 1-.707-.708L7.976 8z"/>
</svg>
          </button>
        
        </div>
   
   <div className="ayser">
   <button onClick={AC}>AC</button> 
              <Link to="/Profile">
        <button className="calchome"> Go to Main</button>
          </Link>
   </div>
      
      </div>


      
    </div>

  );
}

export default Exp;
