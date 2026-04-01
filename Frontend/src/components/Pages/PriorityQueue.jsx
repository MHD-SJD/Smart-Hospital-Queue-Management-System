import React from 'react';

const PriorityQueue = ({ queue, onServeNext, onNavigate }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Priority Queue</h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Max-Heap — Critical patients always rise to top</p>
        </div>
        <div className="flex items-center gap-2.5">
           <span className="bg-bg-elevated border border-border rounded-lg px-2.5 py-1 text-[0.65rem] font-bold text-red tracking-wider uppercase">⛰ MAX-HEAP</span>
           <button 
             onClick={() => onNavigate('register')}
             className="bg-teal text-bg-base font-bold text-[0.85rem] px-5 py-2.5 rounded-xl shadow-[0_0_20px_rgba(0,210,200,0.3)] hover:shadow-[0_0_32px_rgba(0,210,200,0.5)] hover:-translate-y-0.5 transition-all"
             >+ Add Patient</button>
        </div>
      </div>

      <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
               <div className="w-7 h-7 bg-red/10 text-red rounded-lg flex items-center justify-center text-[0.8rem]">⛰</div>
               Live Queue — <span className="text-red">{queue.length}</span> Waiting
            </div>
            <div className="flex items-center gap-2">
                <button className="bg-bg-elevated border border-border rounded-lg px-3 py-1.5 text-[0.78rem] font-semibold text-text-secondary hover:text-teal hover:border-teal transition-all">⬆ Re-Heapify</button>
                <button 
                   onClick={async () => {
                     const p = await onServeNext();
                     if (p) alert(`Serving Patient: ${p.name}`);
                   }}
                   className="bg-red text-white font-bold text-[0.78rem] px-4 py-1.5 rounded-lg hover:shadow-[0_0_20px_rgba(255,59,92,0.4)] hover:-translate-y-0.5 transition-all"
                   >✔ Serve Next</button>
            </div>
        </div>
        <div className="p-5">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {queue.map((p, idx) => (
                <div key={p.id} className={`flex items-center gap-4 p-4 rounded-xl border border-border bg-bg-elevated relative overflow-hidden transition-all hover:border-border-glow hover:-translate-x-1 group 
                    ${p.emergency_level === 'CRITICAL' ? 'bg-red/5 border-red/20' : ''}`}>
                   
                   {/* Level Bar */}
                   <div className={`absolute left-0 top-0 bottom-0 w-1 
                     ${p.emergency_level === 'CRITICAL' ? 'bg-red' : p.emergency_level === 'HIGH' ? 'bg-orange' : p.emergency_level === 'MEDIUM' ? 'bg-yellow' : 'bg-green'}`} 
                   />

                   <div className="font-mono text-[0.7rem] text-text-muted w-6 font-bold">{idx + 1}</div>
                   
                   <div className={`w-11 h-11 rounded-xl bg-bg-card border border-border flex items-center justify-center font-display font-bold text-[1rem] shrink-0 
                     ${p.emergency_level === 'CRITICAL' ? 'text-red shadow-[0_0_15px_rgba(255,59,92,0.1)] border-red/20' : ''}`}>
                      {p.name.charAt(0)}
                   </div>

                   <div className="flex-1 min-w-0">
                      <div className="font-bold text-[1rem] truncate group-hover:text-teal transition-colors">{p.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                         <span className="text-[0.75rem] text-text-secondary font-mono truncate">{p.diseas}</span>
                         <span className="text-text-muted text-[0.75rem]">•</span>
                         <span className="text-[0.75rem] text-text-muted font-mono">{p.age}y/o</span>
                      </div>
                   </div>

                   <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className={`text-[0.65rem] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-md border 
                        ${p.emergency_level === 'CRITICAL' ? 'bg-red/15 text-red border-red/30' : 
                          p.emergency_level === 'HIGH' ? 'bg-orange/15 text-orange border-orange/30' :
                          p.emergency_level === 'MEDIUM' ? 'bg-yellow/15 text-yellow border-yellow/30' :
                          'bg-green/15 text-green border-green/30'}`}>
                        {p.emergency_level}
                      </span>
                      <div className="flex items-center gap-1.5 text-[0.7rem] font-mono text-text-muted">
                        <span className="w-2 h-2 rounded-full bg-green/40 animate-pulse"></span>
                        {14 + idx * 5}m wait
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default PriorityQueue;
