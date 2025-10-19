import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice';

export const store = configureStore({// this function creates a Redux store that holds the complete state tree of your app.
    reducer: todoReducer,
}) 