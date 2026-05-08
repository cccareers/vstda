import "./App.css";
import { useState } from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm.jsx";

function App() {
  const [todosCollection, setTodosCollection] = useState([]);

  function removeTodo(itemToRemove) {
    setTodosCollection(todosCollection.filter((tdi) => tdi !== itemToRemove));
  }

  function updateTodo(itemToUpdate, updatedItem) {
    setTodosCollection(
      (todosCollection.map((tdi) => {
        if (tdi === itemToUpdate) return updatedItem;
        else return tdi;
      })).sort()
    );
  }

  function addTodo(newItem) {
    setTodosCollection([...todosCollection, newItem].sort());
  }


  return (
    <div>
      <div className="title-area">
        <h1>Very Simple Todo App</h1>
        <p>Track all of the things</p>
      </div>
      <div className="main-wrapper">
        <div className="add-form-container">
        <h2>Add New Todo</h2>
        <TodoForm addTodo={addTodo} newText={""} newPriority={1}/>
        </div>
        <div className="view-todos">
          <h2>View Todos</h2>
          {todosCollection.length === 0 ? (
            <div className="welcome-message">
              <h3>Welcome to Very Simple Todo App!</h3>
              <p>Get started now by adding a new todo on the left.</p>
            </div>
          ) : (
            <TodoList
              todos={todosCollection}
              updateTodo={updateTodo}
              deleteTodo={removeTodo}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
