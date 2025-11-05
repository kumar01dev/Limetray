import React, { useState } from 'react';
import { useTodo } from '../hooks/useTodo';

const TaskForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const { addTask } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask(title);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', marginBottom: '1rem' }}>
      <input
        className="todo-input"
        type="text"
        placeholder="Add a new task"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit" style={{ backgroundColor: '#4f46e5', color: '#fff' }}>
        Add
      </button>
    </form>
  );
};

export default TaskForm;