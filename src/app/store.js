import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "../features/todos/todoSlice";
import filtersSlice from "../features/filters/filterSlice";

export const store = configureStore({
  reducer: {
    todos: todoSlice,
    filters: filtersSlice,
  },
});
