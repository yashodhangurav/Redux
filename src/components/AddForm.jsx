import {useState} from "react";
import {useDispatch} from "react-redux";
import {addTodo} from "../features/todo/todoSlice";

export default function AddForm() {
    const[task, setTask] = useState("");
    const dispatch = useDispatch();

    const submitHandler = (evt)=>{
        evt.preventDefault();
        console.log(task);
        dispatch(addTodo(task));
        setTask("");
    }

    return (
        <>
            <h2>Add Todo</h2>
            <form onSubmit={submitHandler}>
                <input type="text" onChange={(e)=>setTask(e.target.value)} placeholder="Enter todo task" />
                <button type="submit">Add Todo</button>
            </form>
        </>
    )
}