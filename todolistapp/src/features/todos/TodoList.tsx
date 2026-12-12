import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import TodoItem from "../../components/TodoItem";

export default function TodoList() {
  const { items, filter } = useSelector((state: RootState) => state.todos);

  const filteredTodos = items.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "completed") return todo.completed;
    return !todo.completed;
  });

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} {...todo} />
      ))}
    </ul>
  );
}
