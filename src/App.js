import TodoList from "./components/TodoList";
import "./components/Todo.css";

function App() {
  const todos = [
    "Learn React",
    "Practice Components",
    "Build Todo App"
  ];

  return (
    <div className="app">
      <h1>My Todo List</h1>
      <TodoList todos={todos} />
    </div>
  );
}

export default App;
