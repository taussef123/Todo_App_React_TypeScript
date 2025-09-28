import { Link ,useSearchParams} from "react-router-dom";

const Navbar=()=>{
     const [searchParams]=useSearchParams()
   
    let todosData=searchParams.get("todos")
    return(
      <nav>
        <Link 
        id="link"
        to="/" className={todosData === null ? "active" : ""}>All</Link>
        <Link 
        id="link"
        to="/?todos=active" className={todosData === "active" ?  "active":""}>Active</Link>
        <Link 
        id="link"
        to="/?todos=completed" className={todosData === "completed" ?  "active":""}>Completed</Link>
      </nav>
    )
}


export default Navbar;