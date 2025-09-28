import AddTodo from "./components/AddTodo"
import Navbar from "./components/Navbar"
import Todos from "./components/Todos"
import { RiCalendarTodoFill } from "react-icons/ri";

import "./App.css";
function App() {
 

  return (
    <>
      
     <main>
       <h1> <RiCalendarTodoFill  className="rill"/>TODOREACT + TYPESCRIPT<RiCalendarTodoFill className="rill"/></h1>
       <Navbar/>
       <AddTodo/>
       <Todos/>
     </main>
    </>
  )
}

export default App
