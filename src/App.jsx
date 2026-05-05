import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TaskInput from './components/TaskInput';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Background3D from './components/Background3D';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('neonTasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [
      { id: '1', text: 'Initialize neural network', priority: 'high', completed: true },
      { id: '2', text: 'Calibrate optical sensors', priority: 'medium', completed: false },
      { id: '3', text: 'Download cyberware updates', priority: 'low', completed: false },
    ];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('neonTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = ({ text, priority }) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      priority,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans">
      <Background3D />
      
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 z-10 flex flex-col relative pt-8">
        {/* Ambient background glow for main content area */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-[#b026ff]/10 blur-[120px] rounded-full pointer-events-none" />

        <TaskInput onAdd={addTask} />
        
        <FilterBar filter={filter} setFilter={setFilter} />
        
        <TaskList 
          tasks={filteredTasks} 
          onToggle={toggleTask} 
          onDelete={deleteTask} 
        />
      </main>
    </div>
  );
}

export default App;
