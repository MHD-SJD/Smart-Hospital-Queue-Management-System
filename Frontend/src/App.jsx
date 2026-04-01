import React, { useState, useEffect } from 'react';
import Sidebar from './components/sidebar';
import Dashboard from './components/dashbord';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: false });
  };

  const formatDate = (date) => {
    const options = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-US', options).toUpperCase();
  };

  return (
    <div className="relative isolate min-h-screen font-body flex transition-all duration-500">
      {/* Background decoration */}
      <div className="fixed -z-10 top-0 left-0 right-0 h-96 bg-gradient-to-b from-brand-cyan/5 to-transparent pointer-events-none" />
      
      {/* Sidebar Wrapper */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-h-0 min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 shrink-0 bg-slate-900/50 backdrop-blur-xl border-b border-white/[0.03] px-8 flex items-center justify-between sticky top-0 z-40">
           <div className="flex items-center gap-10">
              <div className="flex items-center gap-2.5 group cursor-pointer">
                 <div className="w-9 h-9 bg-gradient-to-br from-brand-cyan to-brand-teal rounded-xl flex items-center justify-center text-slate-900 shadow-lg shadow-brand-cyan/20 group-hover:scale-105 transition-transform duration-300">
                    <span className="text-[1.1rem]">🏥</span>
                 </div>
                 <div className="font-display font-extrabold text-xl tracking-tight leading-none">
                    Medi<span className="text-brand-cyan tracking-tighter">Queue</span>
                    <div className="text-[0.6rem] font-mono text-slate-500 uppercase tracking-widest mt-0.5">Clinical IQ System</div>
                 </div>
              </div>
              
              <nav className="hidden md:flex items-center gap-1.5 p-1 bg-slate-800/40 rounded-xl border border-white/[0.03]">
                 <div className="px-3 py-1 text-[0.65rem] font-mono font-bold text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)] animate-pulse" />
                    STATUS: OPERATIONAL
                 </div>
              </nav>
           </div>

           <div className="flex items-center gap-6">
              <div className="hidden lg:flex flex-col items-end gap-0.5">
                 <div className="text-[0.75rem] font-mono font-bold text-slate-200">{formatTime(currentTime)}</div>
                 <div className="text-[0.6rem] font-mono text-slate-500 truncate max-w-[120px]">{formatDate(currentTime)}</div>
              </div>
           </div>
        </header>

        {/* Main Section */}
        <main className="flex-1 overflow-y-auto p-8 relative scroll-smooth bg-slate-950/20">
           <div className="max-w-[1440px] mx-auto min-h-full">
              <Dashboard activeTab={activeTab} setActiveTab={setActiveTab} />
           </div>
        </main>
      </div>
    </div>
  );
};

export default App;