import { Link } from "react-router-dom";
import "./Signin.css"
export default function Signin (){
    return (
        <div className="Signin">
            <input placeholder="First name" type="text" /> <br/> <br/>
            <input placeholder="Last Name" type="text"/> <br/> <br/>
            <input placeholder="Mobile number" type="text" /><br/> 
            <input placeholder="Your password" type="text" /> <br/> <br/>
            

        <Link to="/Profile">
        <button id="But">Sign in</button> <br /> <br/>
        </Link>

        <Link to="/">
        <button id="But2">Go to first page</button>
        </Link>
        

        </div>
    )
}

