import React from 'react';

const DashboardView = ({ patients, doctors, queue, onNavigate }) => {
  const stats = [
    { label: 'Ingested Patients', value: patients.length, icon: '🧑‍⚕️', color: 'brand-cyan' },
    { label: 'Critical Heap Node', value: queue.filter(p => p.emergency_level === 'CRITICAL').length, icon: '🔥', color: 'brand-red' },
    { label: 'Available Personnel', value: doctors.length, icon: '👨‍⚕️', color: 'brand-teal' },
    { label: 'System Queue', value: queue.length, icon: '⏱', color: 'brand-orange' },
  ];

  const StatCard = ({ stat }) => (
    <div className="glass-card group overflow-hidden h-full relative p-6">
      <div className={`absolute -top-4 -right-4 w-24 h-24 bg-${stat.color}/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700`} />
      
      <div className="relative isolate">
         <div className="flex items-center justify-between mb-4">
            <div className={`w-10 h-10 bg-${stat.color}/10 rounded-xl flex items-center justify-center text-lg border border-${stat.color}/20 group-hover:bg-${stat.color} group-hover:text-slate-900 transition-all duration-500`}>
               {stat.icon}
            </div>
            {stat.trend && (
              <div className={`px-2 py-0.5 rounded-lg font-mono text-[0.6rem] font-black border tracking-tighter
                 ${stat.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border-rose-500/30'}`}>
                 {stat.change}
              </div>
            )}
         </div>

         <div className="space-y-1">
            <div className={`text-3xl font-display font-black tracking-tight group-hover:translate-x-1 transition-transform duration-300`}>{stat.value}</div>
            <div className="text-[0.7rem] font-mono font-bold tracking-widest text-slate-500 uppercase group-hover:text-slate-400 transition-colors">{stat.label}</div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 group">
      
      {/* Dynamic Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-2 border-b border-white/[0.03]">
         <div className="space-y-1">
            <h1 className="text-4xl font-display font-black tracking-tight text-white group-hover:text-brand-cyan transition-colors duration-500">System Monitoring <span className="text-brand-cyan">Dashboard</span></h1>
            <p className="text-slate-400 font-medium tracking-tight">Real-time clinical logistics and resource provisioning overview</p>
         </div>
         <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('register')}
              className="bg-brand-cyan text-slate-900 font-display font-black text-[0.82rem] px-8 py-3 rounded-2xl shadow-xl shadow-brand-cyan/20 hover:shadow-brand-cyan/40 hover:-translate-y-1 transition-all active:scale-95 uppercase tracking-wider"
              >Provision Patient Node</button>
         </div>
      </div>

      {/* Stats Cluster */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => <StatCard key={idx} stat={s} />)}
      </div>

      {/* Split Views */}
      <div className="grid grid-cols-1 xl:grid-cols-7 gap-8">
         {/* Live Heap Queue Section */}
         <div className="xl:col-span-4 space-y-6">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-2.5 h-8 bg-brand-cyan rounded-full shrink-0" />
                  <h2 className="text-xl font-display font-black tracking-tight">Live Heap <span className="text-brand-cyan">Priority Matrix</span></h2>
               </div>
               <button 
                onClick={() => onNavigate('queue')}
                className="text-[0.7rem] font-mono font-black uppercase text-slate-500 hover:text-brand-cyan transition-colors"
                >View All Threads →</button>
            </div>
            
            <div className="space-y-3">
               {queue.slice(0, 5).map((p, idx) => (
                 <div key={p.id} className="glass-card flex items-center gap-5 p-4 relative group">
                    <div className="font-mono text-slate-700 text-[0.9rem] font-black w-8 text-center shrink-0">0{idx + 1}</div>
                    
                    <div className="relative w-12 h-12 shrink-0">
                       <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/10 to-transparent rounded-xl" />
                       <div className="absolute inset-0 flex items-center justify-center font-display font-black text-[1.1rem] text-slate-300">
                          {p.name.charAt(0)}
                       </div>
                    </div>

                    <div className="flex-1 min-w-0">
                       <div className="flex items-center gap-2">
                          <div className="font-bold text-[1rem] tracking-tight text-slate-100 truncate group-hover:text-brand-cyan transition-colors">{p.name}</div>
                          <div className={`w-1.5 h-1.5 rounded-full ${p.emergency_level === 'CRITICAL' ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse' : 'bg-emerald-500'}`} />
                       </div>
                       <div className="flex items-center gap-2 mt-0.5 text-[0.7rem] font-mono font-bold text-slate-500">
                          <span className="truncate max-w-[120px]">{p.diseas}</span>
                          <span>|</span>
                          <span>LATENCY: {14 + idx * 3}ms</span>
                       </div>
                    </div>

                    <div className="hidden sm:flex flex-col items-end gap-1 shrink-0 px-4">
                       <div className={`text-[0.6rem] font-mono font-black uppercase px-2 py-0.5 rounded border 
                          ${p.emergency_level === 'CRITICAL' ? 'text-rose-500 border-rose-500/30' : 'text-slate-400 border-white/[0.05]'}`}>
                          {p.emergency_level}
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {/* Personnel Topology (Graph preview) */}
         <div className="xl:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-2.5 h-8 bg-brand-teal rounded-full shrink-0" />
                  <h2 className="text-xl font-display font-black tracking-tight">Active Node <span className="text-brand-teal">Personnel</span></h2>
               </div>
               <button 
                onClick={() => onNavigate('doctors')}
                className="text-[0.7rem] font-mono font-black uppercase text-slate-500 hover:text-brand-teal transition-colors"
                >Audit Topology →</button>
            </div>

            <div className="glass-card p-6 h-fit bg-slate-900/60 flex flex-col gap-5 border-l-4 border-l-brand-teal/30">
               {doctors.slice(0, 4).map(d => (
                 <div key={d.doctor_id} className="flex items-center gap-4 p-2.5 rounded-xl hover:bg-white/[0.02] transition-colors group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/[0.05] overflow-hidden flex items-center justify-center font-display font-bold text-[0.8rem] text-brand-teal ring-0 group-hover:ring-2 ring-brand-teal/20 transition-all duration-300">
                       {d.name.split('. ')[1]?.charAt(0) || d.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                       <div className="text-[0.9rem] font-bold text-slate-200 group-hover:text-brand-teal transition-colors truncate">{d.name}</div>
                       <div className="text-[0.65rem] font-mono font-bold text-slate-500 uppercase tracking-widest truncate">{d.specialization}</div>
                    </div>
                    <div className={`w-2.5 h-2.5 rounded-full ${d.status === 'Available' ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                 </div>
               ))}
               <button 
                  onClick={() => onNavigate('doctors')}
                  className="w-full py-4 rounded-xl border border-dashed border-slate-800 hover:border-brand-teal/40 hover:bg-brand-teal/5 transition-all text-slate-600 hover:text-brand-teal text-[0.75rem] font-mono font-black uppercase"
               >
                  Sync Cluster Personnel
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default DashboardView;
