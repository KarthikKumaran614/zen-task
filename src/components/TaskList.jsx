import React, { useState } from 'react';
import { Plus, X, Check, Trash2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../index.css';

const TaskList = () => {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Design ZenTask interface', completed: false },
        { id: 2, text: 'Implement Pomodoro timer', completed: false },
    ]);
    const [newTask, setNewTask] = useState('');

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([{ id: Date.now(), text: newTask, completed: false }, ...tasks]);
        setNewTask('');
    };

    const handleComplete = (id) => {
        // Set crumbling state to trigger animation
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, isCrumbling: true } : t
        ));

        // Delete after animation (400ms vibrate + 600ms crumble = 1000ms total)
        setTimeout(() => {
            setTasks(prev => prev.filter(t => t.id !== id));
        }, 1000);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="task-list-container">
            <h3 className="section-title">Today's Focus</h3>
            <form onSubmit={addTask} className="task-form">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a new task..."
                    className="task-input"
                />
                <button
                    type="submit"
                    disabled={!newTask.trim()}
                    className={`add-task-btn ${newTask.trim() ? 'active' : 'disabled'}`}
                >
                    <Plus size={18} />
                </button>
            </form>

            <ul className="task-items-list custom-scrollbar">
                <AnimatePresence>
                    {tasks.map((task) => (
                        <motion.li
                            key={task.id}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`task-item ${task.isCrumbling ? 'crumbling' : ''}`}
                        >
                            <div className="task-text-container">
                                <button
                                    onClick={() => handleComplete(task.id)}
                                    className={`check-btn`}
                                >
                                    <Circle size={18} />
                                </button>
                                <span
                                    className={`task-text ${task.completed ? 'completed' : ''}`}
                                >
                                    {task.text}
                                </span>
                            </div>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="delete-btn"
                            >
                                <Trash2 size={14} />
                            </button>
                        </motion.li>
                    ))}
                </AnimatePresence>

                {tasks.length === 0 && (
                    <div className="empty-state">
                        Time to recharge.
                    </div>
                )}
            </ul>
        </div>
    );
};

export default TaskList;
