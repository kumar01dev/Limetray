import React, { useState } from 'react';
import { TodoProvider } from './context/TodoContext.tsx';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { useDarkMode } from './hooks/useDarkMode';
import type { Filter } from './types';


const App: React.FC = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [filter, setFilter] = useState<Filter>('all');

  return (
    <TodoProvider>
      <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
        <header>
          <h1 className='text-center text-4xl font-bold'>Task Manager</h1>
          <button onClick={toggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </header>
        <TaskForm />
        <TaskList filter={filter} setFilter={setFilter} />
      </div>
    </TodoProvider>
  );
};

export default App;