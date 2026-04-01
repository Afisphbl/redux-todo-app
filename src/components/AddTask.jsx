import { useDispatch, useSelector } from "react-redux";
import { addTask, onValueChange } from "../features/todos/todoSlice";

function AddTask() {
  const dispatch = useDispatch();
  const { todoValue } = useSelector((state) => state.todos);

  function submitHandler(e) {
    e.preventDefault();

    dispatch(addTask());
  }
  return (
    <form className="todo-form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Add a task..."
        className="todo-input"
        value={todoValue}
        onChange={(e) => dispatch(onValueChange(e.target.value))}
      />
      <button type="submit" className="add-btn">
        Add
      </button>
    </form>
  );
}

export default AddTask;
