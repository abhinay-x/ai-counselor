'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';
import { useUserStore } from '@/store/userStore';

export default function Universities() {
  const [unis, setUnis] = useState<any[]>([]);
  const { user, fetchUser } = useUserStore();

  useEffect(() => {
    api.get('/universities/all').then(res => setUnis(res.data));
  }, []);

  const handleLock = async (id: number) => {
    if(!confirm("Are you sure you want to LOCK this university? This will move you to the Application Stage.")) return;
    try {
        await api.post(`/universities/${id}/lock`);
        await fetchUser(); // Update global state
        alert("University Locked! Check your Dashboard.");
    } catch (e) {
        alert("Failed to lock.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Explore Universities</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {unis.map((u) => (
            <div key={u.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-blue-500">
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{u.name}</h3>
                    <p className="text-slate-400">{u.country}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${u.difficulty === 'Dream' ? 'bg-purple-900 text-purple-200' : u.difficulty === 'Target' ? 'bg-blue-900 text-blue-200' : 'bg-green-900 text-green-200'}`}>
                    {u.difficulty}
                  </span>
               </div>
               <div className="text-sm text-slate-400 space-y-2 mb-6">
                  <p>💰 Avg Cost: ${u.avg_cost}</p>
                  <p>🎓 Min GPA: {u.min_gpa}</p>
               </div>
               <button onClick={() => handleLock(u.id)} className="w-full bg-slate-800 hover:bg-slate-700 text-white py-2 rounded font-medium border border-slate-700">
                 Lock & Apply
               </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
