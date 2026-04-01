import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todoValue: "",
  todos: [],
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    onValueChange(state, action) {
      state.todoValue = action.payload;
    },
    addTask(state) {
      if (!state.todoValue) return;

      const newTask = {
        id: Date.now(),
        text: state.todoValue,
        completed: false,
      };

      state.todos.push(newTask);
      state.todoValue = "";
    },
    onChecked(state, action) {
      const id = action.payload;
      state.todos = state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      );
    },
    onDeleteTask(state, action) {
      const id = action.payload;
      state.todos = state.todos.filter((todo) => todo.id !== id);
    },
  },
});

export const { addTask, onValueChange, onChecked, onDeleteTask } =
  todoSlice.actions;

export default todoSlice.reducer;
