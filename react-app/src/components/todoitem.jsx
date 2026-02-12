import useTodoStore from '../store/todostore';

function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo } = useTodoStore();

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      padding: '10px',
      borderBottom: '1px solid #ddd',
      textDecoration: todo.completed ? 'line-through' : 'none',
      color: todo.completed ? '#888' : '#000'
    }}>
      <span>
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => toggleTodo(todo.id)} 
        />
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)} style={{ color: 'red' }}>
        Delete
      </button>
    </div>
  );
}

export default TodoItem;