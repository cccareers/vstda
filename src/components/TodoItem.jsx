import { useState } from "react";
import TodoForm from "./TodoForm";

const priorityLevel = { 1: "high", 2: "medium", 3: "low" };
function TodoItem({ todo, updateTodo, deleteTodo }) {
  const [editState, setEditState] = useState(false);

  function editTodo(replacementTodo) {
    updateTodo(todo, replacementTodo);
    setEditState(false);
  }

  return (
    <div className="item-area">
      {!editState ? (
        <div
          data-testid="todo-item"
          className={`priority-${priorityLevel[todo[0]]}`}>
            <a>Done:</a>
          <input type="checkbox"/>
          <div className="todo-text-area">{todo[1]}</div>
          <button
            className="edit-todo"
            data-testid="edit-todo"
            onClick={() => {
              setEditState(true);
            }}>
            {"\u{270E}"}
          </button>
          <button
            className="delete-todo"
            data-testid="delete-todo"
            onClick={() => deleteTodo(todo)}>
            {"\u{1F5D1}"}
          </button>
        </div>
      ) : (
        <div className="edit-form-container">
          <h3 className={`edit-priority-${priorityLevel[todo[0]]}`}>Edit Todo Item</h3>
          <TodoForm addTodo={editTodo} newText={todo[1]} newPriority={todo[0]}/>
        </div>
      )}
    </div>
  );
}

export default TodoItem;
