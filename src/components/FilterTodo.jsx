import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/filters/filterSlice";

const FILTERS = ["all", "active", "completed"];

function FilterTodo() {
  const { filter } = useSelector((state) => state.filters);
  const dispatch = useDispatch();

  return (
    <div className="filter-container">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`filter-btn ${f === filter ? "active" : ""}`}
          onClick={() => dispatch(setFilter(f))}
        >
          {f.toUpperCase()}
        </button>
      ))}
      {/* <button
        className="filter-btn active"
        onClick={() => dispatch(setFilter("all"))}
      >
        All
      </button>
      <button
        className="filter-btn"
        onClick={() => dispatch(setFilter("active"))}
      >
        Active
      </button>
      <button
        className="filter-btn"
        onClick={() => dispatch(setFilter("completed"))}
      >
        Completed
      </button> */}
    </div>
  );
}

export default FilterTodo;
