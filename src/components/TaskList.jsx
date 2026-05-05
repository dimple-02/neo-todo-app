import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12 text-white/50 relative z-10"
      >
        <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-4">
          <svg className="w-8 h-8 text-[#00f3ff] opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-lg">No tasks found. Time to add some goals!</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full flex flex-col gap-4 relative z-10 pb-20">
      <AnimatePresence mode="popLayout">
        {tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            onToggle={onToggle} 
            onDelete={onDelete} 
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TaskList;
