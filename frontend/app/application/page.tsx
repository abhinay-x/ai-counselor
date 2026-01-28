'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  auto_generated: boolean;
}

export default function Application() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
        const res = await api.get('/tasks/');
        setTasks(res.data);
    } catch (e) {
        console.error(e);
    }
  };

  const toggleTask = async (task: Task) => {
      if (task.completed) return; // Optional: Allow unchecking?
      try {
          await api.put(`/tasks/${task.id}/complete`);
          setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: true } : t));
      } catch (e) {
          console.error(e);
      }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Application Tasks</h1>
        <p className="text-slate-400 mb-8">Follow this checklist to complete your application.</p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            {tasks.length === 0 ? (
                <div className="p-8 text-center text-slate-500">
                    No tasks yet. Make sure you have locked a university!
                </div>
            ) : (
                <div className="divide-y divide-slate-800">
                    {tasks.map((task) => (
                        <div key={task.id} className="p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors">
                            <div className="flex items-center space-x-4">
                                <button onClick={() => toggleTask(task)} className={`transition-colors ${task.completed ? 'text-green-500' : 'text-slate-500 hover:text-slate-300'}`}>
                                    {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                </button>
                                <span className={`text-lg ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</span>
                                {task.auto_generated && <span className="text-xs bg-blue-900 text-blue-300 px-2 py-0.5 rounded">AI Generated</span>}
                            </div>
                            <div className="text-slate-500 text-sm flex items-center">
                                {task.completed && <span className="flex items-center text-green-500 mr-2">Completed</span>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
