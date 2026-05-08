import TodoItem from './TodoItem';

function TodoList({ todos, updateTodo, deleteTodo }) {
  return (
    <>
      {todos.map((td) => (
        <TodoItem
        key={todos.indexOf(td)}
        todo={td}
        updateTodo={updateTodo}
        deleteTodo={deleteTodo}
        />
      ))}
    </>
  );
}

export default TodoList;
