import { useEffect } from 'react';
import useTodoStore from './store/todostore';
import TodoInput from './components/todoinput';
import TodoItem from './components/todoitem';

function App() {
  const { todos, setTodos } = useTodoStore();

  // 1. Load data from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('my-todo-list');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, [setTodos]);

  // 2. Save data to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('my-todo-list', JSON.stringify(todos));
  }, [todos]);

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>✅ My Tasks</h1>
      <TodoInput />
      
      {todos.length === 0 ? (
        <p>No todos yet. Add one to get started!</p>
      ) : (
        <div style={{ textAlign: 'left', border: '1px solid #ccc', borderRadius: '8px' }}>
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;