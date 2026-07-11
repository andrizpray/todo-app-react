import { useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import './App.css';

// Generate unique ID
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Initial sample todos
const initialTodos = [
  { id: generateId(), text: 'Learn React fundamentals', completed: true },
  { id: generateId(), text: 'Build a Todo App', completed: false },
  { id: generateId(), text: 'Understand localStorage', completed: false },
];

function App() {
  const [todos, setTodos] = useLocalStorage('todos', initialTodos);
  const [filter, setFilter] = useLocalStorage('filter', 'all');

  // Add new todo
  const addTodo = (text) => {
    const newTodo = {
      id: generateId(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Update todo text
  const updateTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  // Filtered todos
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // Counts for filter buttons
  const counts = useMemo(() => ({
    all: todos.length,
    active: todos.filter((todo) => !todo.completed).length,
    completed: todos.filter((todo) => todo.completed).length,
  }), [todos]);

  const hasCompleted = counts.completed > 0;

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Todo App</h1>
        <p>React + localStorage</p>
      </header>

      <main className="app-main">
        <TodoForm onAdd={addTodo} />

        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
          counts={counts}
        />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />

        {hasCompleted && (
          <button onClick={clearCompleted} className="btn btn--clear">
            Clear completed ({counts.completed})
          </button>
        )}
      </main>

      <footer className="app-footer">
        <p>Double-click to edit • Data saved to localStorage</p>
      </footer>
    </div>
  );
}

export default App;
