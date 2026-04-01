import { useDispatch } from "react-redux";
import { onChecked, onDeleteTask } from "../features/todos/todoSlice";

function TodoItem({ id, text, completed }) {
  const dispatch = useDispatch();
  return (
    <li className="todo-item">
      <label className="checkbox-container" htmlFor={`checkbox-${id}`}>
        <input
          type="checkbox"
          id={`checkbox-${id}`}
          checked={completed}
          onChange={() => dispatch(onChecked(id))}
        />
        <span className="checkmark"></span>
      </label>
      <span className={`todo-text ${completed ? "completed" : ""}`}>
        {text}
      </span>
      <button
        className="delete-btn"
        onClick={() => dispatch(onDeleteTask(id))}
        aria-label="Delete todo item"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;
