import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        {/* Abstract Background Blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent">
          Plan Your Study Abroad <br/> Journey With AI
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10">
          From confusion to admission. An intelligent agent that guides you step-by-step: 
          Profile Building 👉 University Shortlisting 👉 Application Guidance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/auth/signup" 
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-full font-semibold transition-all shadow-lg shadow-blue-900/50"
          >
            Start Your Journey
          </Link>
          <Link 
            href="/auth/login" 
            className="px-8 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full font-semibold transition-all"
          >
            Login
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-900 py-8 text-center text-slate-500 text-sm">
        <p>© 2026 AI Counsellor. Built for the Hackathon.</p>
      </footer>
    </div>
  );
}
