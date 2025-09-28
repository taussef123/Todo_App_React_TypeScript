import { useSearchParams } from "react-router-dom";
import { useTodos } from "../store/todo";


const Todos=()=>{
    const {todos,toggleTodoAsCompleted,handleDeleteTodo}=useTodos()

    const [searchParams]=useSearchParams()
    let filterData=todos;
    let todosData=searchParams.get("todos")
  console.log("All todos:", todos);
console.log("Query param:", todosData);
console.log("Filtered todos:", filterData);
    

     if(todosData==="active"){
        filterData=filterData.filter((task)=>!task.completed)
     }
   
     else if(todosData==="completed"){
        filterData=filterData.filter((task)=>task.completed)
     }else{
        filterData=todos;
        console.log(filterData);
        
     }
   
     console.log("filtered",filterData);
 

   
    return(filterData.length ===0 ? (<p>No more work enjoy the day !!!</p>) : ( <ul>
            {
                filterData.map((todo)=>(
                    <li key={todo.id}>
                        <input type="checkbox" id={`todo-${todo.id}`}
                        checked={todo.completed}
                        onChange={()=>toggleTodoAsCompleted(todo.id)}
                        />
                        <label htmlFor={`todo-${todo.id}`}>{todo.task}</label>
                        {
                            todo.completed &&( <button
                            className="btn"
                            onClick={()=>handleDeleteTodo(todo.id)}
                             type="button">Delete</button>)
                        }
                    </li>
                ))
            }
        </ul>
            )
        
        
    )
}

export default Todos;