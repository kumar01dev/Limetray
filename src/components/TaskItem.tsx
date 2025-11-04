import React from 'react';
import type { Task } from '../types';
import { useTodo } from '../hooks/useTodo';

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { toggleTask, deleteTask } = useTodo();

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <span onClick={() => toggleTask(task.id)} style={{ flex: 1, cursor: 'pointer' }}>
        {task.title}
      </span>
      <div className="task-actions">
        <button onClick={() => deleteTask(task.id)} style={{ backgroundColor: '#ef4444', color: '#fff' }}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;