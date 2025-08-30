

import { Link } from "react-router-dom";
import "./Profile.css"
export default function Profile() {
 

  return (
    <div className="Prof">
        <h1>Hi welcome to my Website you can choose site and then use them </h1>
      
      <Link to="/Calc">
        <button>Calculator</button> <br/>
      </Link>
      <Link to="/Exp">
        <button>Expense Tracker</button><br/>
      </Link>
      <Link to="/Todo">
        <button>Todo List</button><br/>
      </Link>
      <Link to="/XO">
        <button>Tic Tac Toe</button><br/> <br/> <br/>
      </Link>
      <Link to="/">
     <button>Sign out</button>
      </Link>

    </div>
  )}    