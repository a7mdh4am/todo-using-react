const TodoCard = ({ todoItem, handleComplete, handleDelete }) => {
    return (
        <li className="card mb-3 d-flex flex-row justify-content-between align-items-center p-3" key={todoItem.id}>
            <h3 style={{textDecoration: todoItem.completed ? "line-through" : "none"}}>{todoItem.content}</h3>
            <div className="contianer d-flex gap-2">
                <button className="btn btn-success" onClick={() => handleComplete(todoItem.id)}>
                    {todoItem.completed ? "Undo" : "Complete"}
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(todoItem.id)}>
                    Delete
                </button>
            </div>
        </li>
    );
};

export default TodoCard;