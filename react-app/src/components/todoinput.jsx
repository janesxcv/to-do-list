import { useState } from 'react';
import useTodoStore from '../store/todostore';

 function TodoInput() {
  const [text, setText] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // Validation: No empty todos
    addTodo(text);
    setText(''); // Clear input
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        style={{ padding: '8px', width: '250px' }}
      />
      <button type="submit" style={{ padding: '8px 15px', marginLeft: '10px' }}>
        Add
      </button>
    </form>
  );
}

export default TodoInput;
