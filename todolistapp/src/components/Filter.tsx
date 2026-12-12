import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/todos/todosSlice";
import type { RootState, AppDispatch } from "../app/store";

export default function Filter() {
  const dispatch = useDispatch<AppDispatch>();
  const current = useSelector((state: RootState) => state.todos.filter);

  return (
    <div>
      <button
        disabled={current === "all"}
        onClick={() => dispatch(setFilter("all"))}
      >
        Tümü
      </button>
      <button
        disabled={current === "active"}
        onClick={() => dispatch(setFilter("active"))}
      >
        Aktif
      </button>
      <button
        disabled={current === "completed"}
        onClick={() => dispatch(setFilter("completed"))}
      >
        Tamamlanan
      </button>
    </div>
  );
}
