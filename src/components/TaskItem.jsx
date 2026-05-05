import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import { cn } from '../utils/cn';

const TaskItem = ({ task, onToggle, onDelete }) => {
  const controls = useAnimation();

  const priorityColors = {
    low: 'green',
    medium: 'yellow',
    high: 'pink',
  };
  
  const pColor = priorityColors[task.priority] || 'cyan';

  // Animation variants for the item
  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, x: -100, scale: 0.9, transition: { duration: 0.2 } }
  };

  return (
    <motion.div
      layout
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ scale: 1.02 }}
      className={cn(
        "glass-card p-4 flex items-center justify-between group cursor-pointer border-l-4 relative overflow-hidden",
        task.completed ? "opacity-60" : "opacity-100"
      )}
      style={{
        borderLeftColor: `var(--color-neon-${pColor})`
      }}
      onClick={() => onToggle(task.id)}
    >
      {/* Background Glow on hover */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none",
        `bg-${pColor}-500`
      )} 
      style={{ backgroundColor: `var(--color-neon-${pColor})` }}
      />

      <div className="flex items-center gap-4 z-10 flex-1">
        <button 
          className="focus:outline-none"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
        >
          {task.completed ? (
            <CheckCircle className="text-[#00ff66] drop-shadow-[0_0_8px_rgba(0,255,102,0.8)]" size={24} />
          ) : (
            <Circle className="text-white/40 hover:text-white transition-colors" size={24} />
          )}
        </button>
        
        <span className={cn(
          "text-lg font-medium transition-all duration-300 flex-1 break-words",
          task.completed ? "text-white/40 line-through" : "text-white"
        )}>
          {task.text}
        </span>
      </div>

      <div className="flex items-center gap-3 z-10 ml-4">
        <span className={cn(
          "text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded border opacity-70",
          `border-${pColor}-500 text-${pColor}-500`
        )}
        style={{ color: `var(--color-neon-${pColor})`, borderColor: `var(--color-neon-${pColor})` }}
        >
          {task.priority}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="text-white/30 hover:text-[#ff007f] hover:drop-shadow-[0_0_8px_rgba(255,0,127,0.8)] transition-all p-2"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default TaskItem;
