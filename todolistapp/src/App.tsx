import "./index.css"; // css dosyasını import et
import AddTodo from "./components/AddTodo";
import TodoList from "./features/todos/TodoList";
import Filter from "./components/Filter";

export default function App() {
  return (
    <div className="app-container">
      <h1>Yapılacaklar</h1>
      <AddTodo />
      <Filter />
      <TodoList />
    </div>
  );
}
