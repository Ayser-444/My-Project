import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Exp.css"

function Balance(props) {
  
    console.log(props.data);
  
    let hist = props.data;
   
    let Balance = 0;
    let income  = 0;
    let expense = 0;
  
    console.log(Balance);
    hist.map((val) => {
      Balance += parseInt(val.amount);
      if(val.amount > 0){
        income = income + parseInt(val.amount)
      } else{
        expense = expense + parseInt( val.amount)
      }
    });
    console.log(Balance);
  
    return (
      <div className="body">
        <h1>Balance: {Balance}</h1>
        <div>
          <h2>income: {income}</h2>
          <h2>expense: {expense}</h2>
        </div>
      </div>
    );
  }
  
  function Exp() {
    let [history, setHistory] = useState([]);
    let amount = useRef();
    let aim = useRef();
  
    function addHistory() {
     
      if(aim.current.value == '' && amount.current.value == ``){
        let ban = alert(`inputs are empty`)
      } else{
        setHistory([
          ...history,
          { aim: aim.current.value, amount: amount.current.value },
        ]);
        amount.current.value = ``;
        aim.current.value = ``;
      }
    }

  function delateHistory(current) {
    let quest = window.confirm(`Are you sure to want to delate`);
    if (quest) {
      let newHistory = history.filter((val, ind) => {
        if (ind !== current) {
          return val;
        }
      });

      setHistory(newHistory);
    }
  }

  return (
      <div className="body2">
          <Balance data={history} />
      <div>
        <label htmlFor="aim">aim : </label>
        <input id="aim" ref={aim} type="text" />
        <br />
        <label htmlFor="amount">amount : </label>
        <input id="amount" ref={amount} type="number" />
        <br />

        <button onClick={addHistory}>add</button>
        <div className="history">
          {history.map((val, ind) => {
            return (
              <div key={ind}>
                <h2>aim : {val.aim}</h2>
                <h2>amount : {val.amount}</h2>
                <button onClick={() => delateHistory(ind)}>delete</button>
              </div>
            );
          })}
          <Link to="/Profile">
        <button> Go to Main </button>
      </Link>
        </div>
      </div>
    </div>
  );
}

export default Exp;