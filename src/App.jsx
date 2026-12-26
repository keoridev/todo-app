import { useState } from "react";
import TodoForm from "./components/todo-form/todo-form";
import TodoList from "./components/todo-list/todo-list";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Изучить React", completed: false },
    { id: 2, text: "Написать код", completed: false },
  ]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const doneCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="app">
      <h1>Список дел</h1>
      <TodoForm onAdd={addTodo} />

      <p className="stats">
        Выполнено: {doneCount} из {totalCount}
      </p>

      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
