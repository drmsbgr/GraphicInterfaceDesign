import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../features/todos/todosSlice";
import type { AppDispatch } from "../app/store";

interface Props {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoItem({ id, text, completed }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <li
      className={completed ? "completed" : ""}
      style={{ textDecoration: completed ? "line-through" : "none" }}
    >
      <input
        type="checkbox"
        checked={completed}
        onChange={() => dispatch(toggleTodo(id))}
      />
      {text}
      <button onClick={() => dispatch(deleteTodo(id))}>Sil</button>
    </li>
  );
}
