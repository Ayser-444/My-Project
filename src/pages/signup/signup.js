
import { Link } from "react-router-dom";
import "./signup.css"
 


export default function SignUp() {
  

  return (
    <div>
        <div className='boxx'>

        <input type="text" placeholder="First name" />
            <input type="text" placeholder="Last name" /> <br/>
            <input type="text" placeholder="Mobile number" /> <br/>
            <input type="password" placeholder="New password"/>  <br/>
            <label htmlFor="month" >Birthday</label>
            <select id="month">
                <option value="January">January</option>
                <option value="February">February</option>
                <option value="March">March</option>
                <option value="April">April</option>
                <option value="May">May</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
                <option value="October">October</option>
                <option value="November">November</option>
                <option value="December">December</option>
               

            </select>  <br/>  <br/>
        </div>
           

            <Link to="/profile">
            <button className="but3">sign up</button> <br/>  
           </Link>

           <Link to="/">
        <button id="But4">Go to first page</button>
        </Link>
      
      

    </div>
  );
}
