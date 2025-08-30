import { useRef, useState } from "react";
import "./Todo.css"
import { Link } from "react-router-dom";
export default function Profile() {
 
    let count=0
    let chekedcount=0
    
      const [todoes, setTodoes] = useState([
        { id: 1, text: `reading`, checked: false },
      ]);
      let [myId, setMyId] = useState(2);
      let inpRef = useRef();
    
      function addTodo() {
        setTodoes([
          ...todoes,
          { id: myId, text: inpRef.current.value, checked: false },
        ]);
        setMyId(myId + 1);
      }
    
      function deleteTodo(delId) {
        console.log(delId);
        let newTodoes = todoes.filter((val) => {
          return val.id !== delId;
        });
        setTodoes(newTodoes);
      }
    
    
      function editToDo(myId) {
        let newToDo = todoes.map((val) => {
          if (val.id === myId) {
            let pr = prompt(`edit to do`, val.text);
            if (pr) {
              return { id: val.id, text: pr, checked: val.checked };
            } else {
              return val;
            }
          } else {
            return val;
          }
        });
    
        setTodoes(newToDo);
      }
    
       function checkbox(){
        let erk = todoes.length
        
       }
        
    
        function checkTodo(checkId) {
        let newTodo = todoes.map((val) => {
          if (val.id === checkId) {
            return { id: val.id, text: val.text, checked: !val.checked };
          } else {
            return val;
          }
        });
        console.log(newTodo);
        setTodoes(newTodo);
      }
    
      return (
        <div>
          <div className="todoList">
            <input ref={inpRef} type="text" />
            <button onClick={addTodo}>Add</button>
    
            <div className="Bigben">
              {todoes.map((todo) => {
                return (
                  <div key={todo.id}>
                    <input onClick={() => checkTodo(todo.id)} type="checkbox" />
                    <h2 className={todo.checked ? `nshvac` : `chnshvac`}>
                      {todo.text}
                    </h2>
                    <button onClick={() => deleteTodo(todo.id)}>X</button>
                    <button onClick={()=> editToDo(todo.id)}>✏️</button>
                    
                  </div>
                );
              })}
          <Link to="/Profile">
        <button> Go to Main</button>
          </Link>
            </div>
          </div>
        </div>
      );
    }
    
    
    