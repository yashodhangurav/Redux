import {useSelector} from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodos } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector ((state) => state.todos); //to access the todos from the Redux store by using the useSelector hook.
    console.log(todos);

        const dispatch = useDispatch();

    const clickHandler = (id)=>{
        console.log("delete button clicked");
        dispatch(deleteTodos(id));
    }

    return (
        <>
          <AddForm/>
            <h2>Todo List App</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.task}
                        <button onClick={()=>clickHandler(todo.id)}>delete</button>
                    </li>
                ))}
            </ul>
          
        </>
    )
};