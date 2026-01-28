'use client';
import { useEffect } from 'react';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Dashboard() {
  const { user, fetchUser } = useUserStore();
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (user && !user.onboarding_complete) {
      router.push('/onboarding');
    }
  }, [user, router]);

  if (!user) return <div className="text-white text-center mt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Welcome, {user.name}</h1>
        
        {/* Stage Indicator */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl mb-8">
           <h2 className="text-xl text-slate-400 mb-4">Current Stage</h2>
           <div className="flex items-center space-x-4 overflow-x-auto pb-2">
              {[1, 2, 3, 4].map(s => (
                <div key={s} className={`flex-1 min-w-[150px] p-4 rounded-lg border text-center ${user.stage >= s ? 'bg-blue-900/40 border-blue-500 text-blue-200' : 'bg-slate-950 border-slate-800 text-slate-600'}`}>
                   Stage {s} {user.stage === s && '(Current)'}
                </div>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {/* Card 1: AI Counsellor */}
           <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-2">AI Counsellor</h3>
              <p className="text-slate-400 mb-4">Chat with your personal AI guide to get recommendations.</p>
              <Link href="/counsellor" className="inline-block bg-blue-600 px-4 py-2 rounded text-white text-sm font-semibold">Start Chatting</Link>
           </div>

           {/* Card 2: Universities */}
           <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-purple-500 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-2">Find Universities</h3>
              <p className="text-slate-400 mb-4">Discover Top, Target, and Safe universities tailored for you.</p>
              <Link href="/universities" className="inline-block bg-purple-600 px-4 py-2 rounded text-white text-sm font-semibold">Browse</Link>
           </div>


           {/* Card 3: Application Tracker */}
           <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-green-500 transition-colors opacity-90">
              <h3 className="text-2xl font-bold text-white mb-2">Application Tasks</h3>
              <p className="text-slate-400 mb-4">manage your to-do list and application deadlines.</p>
              {user.stage >= 3 ? (
                 <Link href="/application" className="inline-block bg-green-600 px-4 py-2 rounded text-white text-sm font-semibold">View Tasks</Link>
              ) : (
                <button disabled className="bg-slate-700 px-4 py-2 rounded text-slate-400 text-sm font-semibold cursor-not-allowed">Locked (Lock a University first)</button>
              )}
           </div>

           {/* Card 4: Profile Strength */}
           <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 transition-colors col-span-1 md:col-span-2 lg:col-span-3">
              <h3 className="text-2xl font-bold text-white mb-4">Profile Strength</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                      <p className="text-slate-400 text-sm">Academics</p>
                      <p className="text-xl font-bold text-green-400">Strong</p>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                      <p className="text-slate-400 text-sm">Exams</p>
                      <p className="text-xl font-bold text-yellow-400">In Progress</p>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                      <p className="text-slate-400 text-sm">SOP Readiness</p>
                      <p className="text-xl font-bold text-blue-400">Drafting</p>
                  </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
