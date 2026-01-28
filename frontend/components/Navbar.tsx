'use client';
import Link from 'next/link';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useUserStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AI Counsellor
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {user ? (
                <>
                  <Link href="/dashboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
                  <Link href="/universities" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Universities</Link>
                  <Link href="/counsellor" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">AI Chat</Link>
                  <button onClick={handleLogout} className="text-red-400 hover:text-red-300 px-3 py-2 rounded-md text-sm font-medium">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Login</Link>
                  <Link href="/auth/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">Get Started</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
