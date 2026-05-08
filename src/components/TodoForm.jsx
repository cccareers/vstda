import { useState } from "react";

function TodoForm({ addTodo, newText, newPriority }) {
  const [todoText, setTodoText] = useState(newText);
  const [priority, setPriority] = useState(newPriority);

  //change the data-testid of the textarea and the button based on whether we're adding a new
  //todo or editing a pre-existing one so that it passes the npm test
  //while still being able to use the todoform for both and not repeat code
  const textareaid =
    addTodo.name == "editTodo" ? "update-todo-text" : "create-todo-text";
  const buttonid = addTodo.name == "editTodo" ? "update-todo" : "create-todo";

  return (
    <form className="add-new-item-panel" onSubmit={(e) => e.preventDefault()}>
      <label className="text-label">
        I want to...
        <div>
          <textarea
            data-testid={textareaid}
            rows={10}
            cols={40}
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
          />
        </div>
      </label>
      <label className="priority-label">How much of a priority is this?</label>
      <div>
        <select
          data-testid="create-todo-priority"
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value))}>
          <option value="1">High</option>
          <option value="2">Medium</option>
          <option value="3">Low</option>
        </select>
      </div>
      <button
        className="add-button"
        data-testid={buttonid}
        onClick={() => {
          if (todoText !== "") addTodo([priority, todoText]);
          setTodoText("");
          setPriority(1);
        }}>
        Save Item
      </button>
    </form>
  );
}

export default TodoForm;
