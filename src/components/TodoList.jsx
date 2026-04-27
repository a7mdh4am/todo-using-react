import TodoCard from "./TodoCard";

const TodoList = ({ todos, handleComplete, handleDelete }) => {
  return (
    <div className="container mt-4" style={{maxHeight: "60vh", overflowY: "auto"}}>
        <ul className="container" >
        {todos.map(todo => (
          <TodoCard
            key={todo.id}
            todoItem={todo}
            handleComplete={handleComplete}
            handleDelete={handleDelete}
          />
        ))}
        </ul>
    </div>
    
  );
};

export default TodoList;