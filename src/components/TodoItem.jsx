import { useState } from 'react';

export function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editText.trim() === '') return;
    onUpdate(todo.id, editText.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <li className="todo-item todo-item--editing">
        <form onSubmit={handleSubmit} className="todo-edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="todo-edit-input"
          />
          <div className="todo-edit-actions">
            <button type="submit" className="btn btn--small btn--primary">
              Save
            </button>
            <button type="button" onClick={handleCancel} className="btn btn--small">
              Cancel
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="checkmark"></span>
      </label>

      <span className="todo-text" onDoubleClick={() => setIsEditing(true)}>
        {todo.text}
      </span>

      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="btn btn--icon"
          title="Edit"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="btn btn--icon btn--danger"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
