import { create } from 'zustand';

const useTodoStore = create((set) => ({
  todos: [],
  
  // Action to set todos (used when loading from localStorage)
  setTodos: (todos) => set({ todos }),

  // Add a new todo
  addTodo: (text) => set((state) => ({
    todos: [
      ...state.todos,
      { 
        id: (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2)),
        text,
        completed: false 
      }
    ]
  })),

  // Toggle completion status
  toggleTodo: (id) => set((state) => ({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  })),

  // Delete a todo
  deleteTodo: (id) => set((state) => ({
    todos: state.todos.filter((todo) => todo.id !== id)
  })),
}));

export default useTodoStore;