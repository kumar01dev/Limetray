import React, { useCallback } from 'react';
import type { Task } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';
import { TodoContext } from './TodoContext';

export interface TodoContextType {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (startIndex: number, endIndex: number) => void;
}


export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);

  const addTask = useCallback(
    (title: string) => {
      if (!title.trim()) return;
      setTasks(prev => [...prev, { id: uuidv4(), title, completed: false }]);
    },
    [setTasks]
  );

  const toggleTask = useCallback(
    (id: string) => {
      setTasks(prev =>
        prev.map(task => (task.id === id ? { ...task, completed: !task.completed } : task))
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks(prev => prev.filter(task => task.id !== id));
    },
    [setTasks]
  );

  const reorderTasks = useCallback(
    (startIndex: number, endIndex: number) => {
      setTasks(prev => {
        const updated = Array.from(prev);
        const [moved] = updated.splice(startIndex, 1);
        updated.splice(endIndex, 0, moved);
        return updated;
      });
    },
    [setTasks]
  );

  return (
    <TodoContext.Provider value={{ tasks, addTask, toggleTask, deleteTask, reorderTasks }}>
      {children}
    </TodoContext.Provider>
  );
};