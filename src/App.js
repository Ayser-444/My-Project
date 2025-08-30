  // cd aneluc heto router dom qashelu hamar - npm i react-router-dom
import { Route, Routes } from "react-router-dom";

import Profile from "./pages/Profile/Profile.js";
import SignUp from "./pages/signup/signup.js";
import Calc from "./pages/Calc/Calc.js"
import Exp from "./pages/Exp/Exp.js"
import Todo from "./pages/Todo/Todo.js"
import XO from "./pages/XO/XO.js"
import Signin from "./pages/Signin/Signin.js";
import Start from "./pages/Start/Start.js"





function App() {
  
  return (
   
      <div>
        <Routes>
          <Route path="/Signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Calc" element={<Calc/>} />
          <Route path="/Exp" element={<Exp/>} />
          <Route path="/Todo" element={<Todo/>} />
          <Route path="/XO" element={<XO/>} />
          <Route path="/Signin" element={<Signin/>} />
          <Route path="/" element={<Start/>} />

          
        </Routes>
      </div>
   
  );
}

export default App;
