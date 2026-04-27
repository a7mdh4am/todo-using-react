import { useState } from "react";
const TodoInput = ({ handleAddTask }) => {
    let [todo, setTodo] = useState("");

  return (
    <div className="todo-input container">
      <h1 className="text-center mt-4 mb-4">To-Do App</h1>
      <div className="taskInput d-flex gap-2">
        <input className="form-control" type="text" placeholder="Enter new task" value={todo} onChange={(e) => setTodo(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && todo.trim()) { handleAddTask(todo.trim()); setTodo(""); } }} />
            <button className="btn btn-primary" onClick={() => {handleAddTask(todo); setTodo("");}} disabled={!todo.trim()}>
              Add
            </button>
      </div>
    </div>
  );
};

export default TodoInput;