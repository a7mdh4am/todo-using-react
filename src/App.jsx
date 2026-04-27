import TodoInput from './components/TodoInput';
import './App.css';
import TodoList from './components/TodoList';
import { useEffect, useState } from 'react';

class TodoItem {
  constructor(content) {
    this.id = Math.random().toString(36).substr(2, 9);
    this.content = content;
    this.completed = false;
  }
}

const App = () => {

  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('task')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('task', JSON.stringify(todos));
  }, [todos]);

  const handleAddTask = (task) => {
    const todoItem = new TodoItem(task);
    setTodos((currentTodos) => [...currentTodos, todoItem]);
  };

  const handleComplete = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="App container">
      <TodoInput handleAddTask={handleAddTask} />
      <TodoList
        todos={todos}
        handleComplete={handleComplete}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default App;