'use client';
import { useState, useRef, useEffect } from 'react';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

export default function Counsellor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Hello! I am your AI Counsellor. How can I help you plan your study abroad journey today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      setMessages(prev => [...prev, { role: 'ai', content: res.data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Sorry, I am having trouble connecting right now.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-8 flex flex-col h-[calc(100vh-64px)]">
        <h1 className="text-3xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">AI Counsellor</h1>
        
        <div className="flex-grow bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
           {/* Chat Area */}
           <div className="flex-grow overflow-y-auto p-4 space-y-4" ref={scrollRef}>
             {messages.map((m, i) => (
               <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex max-w-[80%] md:max-w-[70%] p-4 rounded-xl ${m.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none'}`}>
                     <div className="mr-3 mt-1">
                        {m.role === 'ai' ? <Bot size={20} /> : <User size={20} />}
                     </div>
                     <div>{m.content}</div>
                  </div>
               </div>
             ))}
             {loading && (
                 <div className="flex justify-start">
                    <div className="bg-slate-800 text-slate-200 p-4 rounded-xl rounded-bl-none flex items-center">
                        <Bot size={20} className="mr-3" />
                         <span className="animate-pulse">Thinking...</span>
                    </div>
                 </div>
             )}
           </div>

           {/* Input Area */}
           <form onSubmit={handleSend} className="p-4 bg-slate-950 border-t border-slate-800 flex gap-4">
             <input 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               className="flex-grow bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none text-slate-200"
               placeholder="Ask for university recommendations, or help with SOP..."
             />
             <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-lg transition-colors disabled:opacity-50">
               <Send size={24} />
             </button>
           </form>
        </div>
      </div>
    </div>
  );
}
