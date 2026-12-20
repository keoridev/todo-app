import { useState } from "react";
import TodoForm from "./components/todo-form/todo-form";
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
      todos.map((todo) => {
        todo.id === id ? { ...todo, done: !todo.done } : todo;
      }),
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="app">
      <h1>Список дел</h1>
      <p className="stats">
        Выполнено: {doneCount} из {todos.length}
      </p>
      <TodoForm onAdd={addTodo} />
    </div>
  );
}

export default App;
