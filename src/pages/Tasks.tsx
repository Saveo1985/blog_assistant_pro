import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import { collection, query, onSnapshot, addDoc, doc, updateDoc, deleteDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { db, APP_ID } from '../lib/firebase';
import type { Task } from '../types';
import { clsx } from 'clsx';

export const Tasks: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [loading, setLoading] = useState(true);

    // Firestore Collection Reference
    // RULE: apps/{APP_ID}/tasks
    const tasksRef = collection(db, `apps/${APP_ID}/tasks`);

    // 1. READ TASKS (Real-time)
    useEffect(() => {
        const q = query(tasksRef, orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const tasksData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Task[];
            setTasks(tasksData);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // 2. ADD TASK
    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        await addDoc(tasksRef, {
            title: newTaskTitle,
            status: 'open',
            priority: 'medium',
            createdAt: serverTimestamp(),
            dueDate: serverTimestamp() // Placeholder
        });
        setNewTaskTitle('');
    };

    // 3. TOGGLE STATUS
    const toggleStatus = async (task: Task) => {
        const newStatus = task.status === 'done' ? 'open' : 'done';
        await updateDoc(doc(db, `apps/${APP_ID}/tasks`, task.id), { status: newStatus });
    };

    // 4. DELETE TASK
    const deleteTask = async (id: string) => {
        if (confirm('Delete this task?')) {
            await deleteDoc(doc(db, `apps/${APP_ID}/tasks`, id));
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Input Area */}
            <div className="bg-brand-surface p-6 rounded-lg shadow-sm mb-6 border border-gray-200">
                <form onSubmit={handleAddTask} className="flex gap-4">
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Add a new task..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-primary"
                    />
                    <button
                        type="submit"
                        className="bg-brand-dark text-white px-6 py-2 rounded-lg hover:bg-black flex items-center gap-2 font-medium"
                    >
                        <Plus size={18} /> Add Task
                    </button>
                </form>
            </div>

            {/* Task List */}
            <div className="bg-brand-surface rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Loading tasks...</div>
                ) : tasks.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No tasks found. Start by adding one.</div>
                ) : (
                    <ul className="divide-y divide-gray-100">
                        {tasks.map((task) => (
                            <li key={task.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <button onClick={() => toggleStatus(task)} className="text-gray-400 hover:text-brand-primary transition-colors">
                                        {task.status === 'done' ? <CheckCircle className="text-brand-primary" /> : <Circle />}
                                    </button>
                                    <span className={clsx(
                                        "text-lg font-sans",
                                        task.status === 'done' ? "text-gray-400 line-through" : "text-gray-800"
                                    )}>
                                        {task.title}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-xs font-mono text-gray-400 uppercase border px-2 py-0.5 rounded">
                                        {task.priority}
                                    </span>
                                    <button onClick={() => deleteTask(task.id)} className="text-gray-400 hover:text-red-500">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};
