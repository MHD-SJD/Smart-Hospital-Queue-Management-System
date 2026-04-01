import React from 'react';

const RegisteredDoctors = ({ doctors = [] }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Clinical <span className="text-teal">Personnel Node List</span></h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Live overview of registered medical staff and department mapping</p>
        </div>
        <div className="px-3 py-1 bg-teal/10 border border-teal/20 rounded-lg text-[0.65rem] font-mono font-black text-teal uppercase tracking-widest">
           Status: Federated
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {doctors.map((doc) => (
          <div key={doc.doctor_id} className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm group hover:border-teal/30 transition-all duration-300">
             <div className="p-5 border-b border-border/40 bg-gradient-to-r from-teal/5 to-transparent">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-teal/10 border border-teal/20 flex items-center justify-center font-display font-black text-teal text-[1.2rem] group-hover:scale-110 transition-transform duration-300 shadow-inner">
                      {doc.name.charAt(0)}
                   </div>
                   <div className="min-w-0 flex-1">
                      <div className="font-bold text-[1rem] text-text-primary group-hover:text-teal transition-colors truncate">{doc.name}</div>
                      <div className="text-[0.65rem] font-mono font-black text-text-muted uppercase tracking-widest truncate">{doc.specialization}</div>
                   </div>
                   <div className={`w-2.5 h-2.5 rounded-full ${doc.status === 'Available' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                </div>
             </div>

             <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <div className="text-[0.6rem] font-mono font-black text-text-muted uppercase">Phone Node</div>
                      <div className="text-[0.8rem] font-bold text-text-secondary">{doc.phone}</div>
                   </div>
                   <div className="space-y-1">
                      <div className="text-[0.6rem] font-mono font-black text-text-muted uppercase">System Load</div>
                      <div className="text-[0.8rem] font-bold text-text-secondary">{doc.load || 40}%</div>
                   </div>
                </div>

                <div className="space-y-2">
                   <div className="text-[0.6rem] font-mono font-black text-text-muted uppercase">Duty Cycle Availability</div>
                   <div className="flex flex-wrap gap-1.5 font-mono">
                      {doc.availability && doc.availability.length > 0 ? (
                        doc.availability.map(day => (
                          <span key={day} className="px-1.5 py-0.5 bg-bg-elevated border border-border rounded-md text-[0.55rem] font-bold text-text-secondary">
                             {day.substring(0, 3).toUpperCase()}
                          </span>
                        ))
                      ) : (
                        <span className="text-[0.65rem] text-text-muted italic">No availability set</span>
                      )}
                   </div>
                </div>
             </div>

             <div className="px-5 py-3 border-t border-border/40 bg-bg-elevated/40 flex items-center justify-between">
                <div className="text-[0.65rem] font-mono text-text-muted truncate max-w-[150px]">{doc.email}</div>
                <button className="text-[0.6rem] font-black uppercase text-rose-500 hover:text-rose-400 transition-colors">Terminate Node</button>
             </div>
          </div>
        ))}
      </div>

      {doctors.length === 0 && (
        <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-3xl bg-bg-card/40">
           <div className="text-4xl opacity-20 mb-4 font-mono">⚠️</div>
           <div className="text-[0.85rem] font-mono font-black text-text-muted uppercase tracking-widest text-center">
              No Registered Personnel Found in Cluster
           </div>
        </div>
      )}
    </div>
  );
};

export default RegisteredDoctors;
