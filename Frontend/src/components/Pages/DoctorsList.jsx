import React from 'react';

const DoctorsList = ({ doctors }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Doctors & Departments</h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Graph nodes — doctors and departments as connected edges</p>
        </div>
        <span className="bg-bg-elevated border border-border rounded-lg px-2.5 py-1 text-[0.65rem] font-bold text-green tracking-wider uppercase">🕸 GRAPH</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Doctors Grid */}
        <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
           <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
                 <div className="w-7 h-7 bg-green/10 text-green rounded-lg flex items-center justify-center text-[0.8rem]">👨‍⚕️</div>
                 Available Doctors
              </div>
           </div>
           <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {doctors.map(d => (
                    <div key={d.doctor_id} className="bg-bg-elevated border border-border rounded-xl p-4 transition-all hover:border-border-glow hover:-translate-y-0.5 group">
                       <div className="flex items-center gap-3.5 mb-3.5">
                          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal/30 to-green/30 border border-teal/20 flex items-center justify-center font-display font-bold text-[1rem] shrink-0">
                             {d.name.split('. ')[1]?.charAt(0) || d.name.charAt(0)}
                          </div>
                          <div className="min-w-0 flex-1">
                             <div className="font-bold text-[0.95rem] truncate group-hover:text-teal transition-colors">{d.name}</div>
                             <div className="text-[0.75rem] text-text-secondary truncate mt-0.5">{d.specialization}</div>
                          </div>
                          <span className={`text-[0.62rem] font-bold tracking-widest uppercase px-2 py-0.7 rounded-md self-start shrink-0
                            ${d.status === 'Available' ? 'bg-green/15 text-green shadow-[0_0_10px_rgba(0,229,160,0.2)]' : d.status === 'Busy' ? 'bg-red/15 text-red shadow-[0_0_10px_rgba(255,59,92,0.2)]' : 'bg-orange/15 text-orange'}`}>
                            {d.status}
                          </span>
                       </div>
                       <div className="space-y-2">
                          <div className="flex justify-between text-[0.7rem] font-mono text-text-muted">
                             <span>Load Capacity</span>
                             <span>{d.load}%</span>
                          </div>
                          <div className="h-1.5 bg-bg-base rounded-full overflow-hidden p-[1px]">
                             <div 
                                className={`h-full rounded-full transition-all duration-1000 ${d.load > 80 ? 'bg-red shadow-[0_0_8px_rgba(255,59,92,0.6)]' : d.load > 50 ? 'bg-orange shadow-[0_0_8px_rgba(255,140,66,0.6)]' : 'bg-green shadow-[0_0_8px_rgba(0,229,160,0.6)]'}`} 
                                style={{ width: `${d.load}%` }} 
                             />
                          </div>
                       </div>
                       <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-border/40">
                          <div className="flex items-center gap-2.5">
                             <div className="text-text-muted hover:text-teal transition-colors cursor-pointer text-[0.9rem]">📧</div>
                             <div className="text-text-muted hover:text-teal transition-colors cursor-pointer text-[0.9rem]">📞</div>
                          </div>
                          <button className="text-[0.7rem] font-bold text-text-muted hover:text-red transition-colors">REMOVE Node</button>
                       </div>
                    </div>
                  ))}
              </div>
           </div>
        </div>

        {/* Department Map Visualization Placeholder */}
        <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
           <div className="px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
                 <div className="w-7 h-7 bg-teal/10 text-teal rounded-lg flex items-center justify-center text-[0.8rem]">🏛</div>
                 Department Map (Graph Nodes)
              </div>
           </div>
           <div className="flex-1 p-8 flex flex-col items-center justify-center relative overflow-hidden group">
              {/* Simple CSS-based visualization of graph nodes */}
              <div className="relative w-full aspect-square max-w-[320px] bg-bg-elevated/40 rounded-full border border-teal/10 flex items-center justify-center">
                 <div className="w-20 h-20 bg-teal shadow-[0_0_40px_rgba(0,210,200,0.4)] rounded-full flex items-center justify-center font-display font-black text-bg-base z-10 transition-transform group-hover:scale-110">ER</div>
                 
                 {/* Radial Orbit Departments */}
                 {[
                   { label: 'CARDIO', icon: '❤️', angle: 0, color: 'red' },
                   { label: 'NEURO', icon: '🧠', angle: 72, color: 'orange' },
                   { label: 'ORTHO', icon: '🦴', angle: 144, color: 'teal' },
                   { label: 'GEN', icon: '💊', angle: 216, color: 'green' },
                   { label: 'PULMO', icon: '🫁', angle: 288, color: 'yellow' },
                 ].map((dept, idx) => (
                   <div 
                    key={idx} 
                    className="absolute group-hover:scale-110 transition-all duration-700" 
                    style={{ 
                      transform: `rotate(${dept.angle}deg) translate(110px) rotate(-${dept.angle}deg)` 
                    }}
                   >
                     <div className={`w-14 h-14 bg-bg-card border-2 border-${dept.color} rounded-full flex flex-col items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.3)]`}>
                        <div className="text-[1.1rem]" aria-hidden="true">{dept.icon}</div>
                        <div className={`text-[0.55rem] font-black tracking-tighter text-${dept.color} mt-0.5`}>{dept.label}</div>
                     </div>
                   </div>
                 ))}

                 {/* Connecting Edges (SVG) */}
                 <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none stroke-teal">
                    <line x1="50%" y1="50%" x2="80%" y2="50%" strokeWidth="1" />
                    <line x1="50%" y1="50%" x2="60%" y2="80%" strokeWidth="1" />
                    <line x1="50%" y1="50%" x2="30%" y2="20%" strokeWidth="1" />
                 </svg>
              </div>
              <div className="mt-8 text-center max-w-[240px]">
                 <p className="text-text-muted text-[0.75rem] font-mono leading-relaxed uppercase tracking-widest">Departmental Graph Visualization — Adjacency List Mapping Ready</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorsList;
