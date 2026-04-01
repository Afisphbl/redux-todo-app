import { useDispatch, useSelector } from "react-redux";
import { addTask, onValueChange } from "./features/todos/todoSlice";
import TodoList from "./components/TodoList";
import AddTask from "./components/AddTask";
import FilterTodo from "./components/FilterTodo";

function App() {
  return (
    <div className="app-card">
      <h1>Redux SleekTasks</h1>
      <AddTask />
      <TodoList />
      <FilterTodo />
    </div>
  );
}

export default App;
