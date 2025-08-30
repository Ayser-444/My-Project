 
 import { Link } from "react-router-dom";
 import "./Start.css"
 
 export default function Start(){
    return(
     <div className="StartPage">
      <h2>if you already signed up you can click Sign in</h2>
        <Link to="Signup"> 
        <button className="Signnn1"> Sign up </button>
        </Link>
        
        <Link to="Signin">
        <button className="Signuppp2">Sign in</button>
        </Link> 
     </div>
    )
 }