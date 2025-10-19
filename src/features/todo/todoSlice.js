// reducers
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{id: "abc", task: "demo-task", isDone: false}],
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers:{
        addTodo: (state, action)=>{
            const newTodo = {
                id: nanoid(),
                task: action.payload,
                isDone: false,
            };
            state.todos.push(newTodo); //direct mutation is allowed in Redux Toolkit
        },
        deleteTodos: (state, action)=>{
            // action payload is the id of the todo to be deleted
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
        },
        markAsDone: (state, action)=>{  
            state.todos = state.todos.map(todo => {
                if(todo.id === action.payload){
                    todo.isDone = true;
                }
                return todo;
            });
        }
    }
})

export const { addTodo, deleteTodos, markAsDone } = todoSlice.actions;
export default todoSlice.reducer;