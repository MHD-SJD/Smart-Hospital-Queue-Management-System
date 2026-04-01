import React, { useState, useMemo } from 'react';

const PatientHistory = ({ history }) => {
  const [selectedPactionId, setSelectedPactionId] = useState(null);

  // Group history by paction_id
  const groupedPatients = useMemo(() => {
    const groups = {};
    history.forEach(record => {
      const pId = record.paction_id || `ID-${record.id}`; // Fallback if paction_id is missing
      if (!groups[pId]) {
        groups[pId] = {
          paction_id: pId,
          name: record.name,
          visits: []
        };
      }
      groups[pId].visits.push(record);
    });
    // Convert to array and sort visits by action_datetime descending
    return Object.values(groups).map(group => ({
      ...group,
      visits: group.visits.sort((a, b) => new Date(b.action_datetime || b.id) - new Date(a.action_datetime || a.id))
    }));
  }, [history]);

  const selectedPatient = groupedPatients.find(p => p.paction_id === selectedPactionId);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Patient History</h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Visit Archive — Linked by Patient Identifier</p>
        </div>
        <span className="bg-bg-elevated border border-border rounded-lg px-2.5 py-1 text-[0.65rem] font-bold text-orange tracking-wider uppercase">🔗 AGGREGATED RECORDS</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* All Patients List */}
        <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm h-fit">
           <div className="px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
                 <div className="w-7 h-7 bg-orange/10 text-orange rounded-lg flex items-center justify-center text-[0.8rem]">📋</div>
                 Registered Patients ({groupedPatients.length})
              </div>
           </div>
           <div className="max-h-[500px] overflow-y-auto">
              <div className="divide-y divide-border/40">
                 {groupedPatients.map((p) => (
                   <div 
                    key={p.paction_id} 
                    onClick={() => setSelectedPactionId(p.paction_id)}
                    className={`flex items-center gap-4 px-5 py-4 transition-all cursor-pointer group 
                      ${selectedPactionId === p.paction_id ? 'bg-teal/10 border-l-4 border-l-teal' : 'hover:bg-bg-elevated/50'}`}
                   >
                      <div className={`w-3 h-3 rounded-full shrink-0 ${p.visits[0]?.emergency_level === 'CRITICAL' ? 'bg-red shadow-[0_0_8px_rgba(255,59,92,0.4)]' : 'bg-green opacity-50'}`} />
                      <div className="flex-1 min-w-0">
                         <div className={`font-bold text-[1rem] tracking-tight ${selectedPactionId === p.paction_id ? 'text-teal' : 'text-text-primary'}`}>
                           {p.name}
                         </div>
                         <div className="text-[0.7rem] text-text-muted font-mono uppercase tracking-widest mt-1 flex items-center gap-2">
                           <span className="text-text-secondary font-bold bg-white/5 px-1.5 py-0.5 rounded italic">ID: {p.paction_id}</span>
                           <span>•</span>
                           <span>{p.visits.length} Visit{p.visits.length > 1 ? 's' : ''}</span>
                         </div>
                      </div>
                      <div className="text-[0.8rem] text-text-muted group-hover:translate-x-1 transition-transform">→</div>
                   </div>
                 ))}
                 {groupedPatients.length === 0 && (
                    <div className="p-10 text-center text-text-muted font-display text-[0.9rem]">No patient records found</div>
                 )}
              </div>
           </div>
        </div>

        {/* Visit Timeline */}
        <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
           <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
                 <div className="w-7 h-7 bg-teal/10 text-teal rounded-lg flex items-center justify-center text-[0.8rem]">📅</div>
                 Visit Timeline — <span className="text-teal">{selectedPatient ? selectedPatient.name : 'Select a patient'}</span>
              </div>
           </div>
           <div className="flex-1 p-6 max-h-[500px] overflow-y-auto custom-scrollbar">
              {selectedPatient ? (
                 <div className="relative pl-7 border-l-2 border-border/60 space-y-10 py-2 ml-2">
                    {selectedPatient.visits.map((visit, index) => (
                      <div key={visit.id} className="relative">
                         {/* Timeline Bullet */}
                         <div className={`absolute -left-[37px] top-1 w-5 h-5 rounded-full border-4 border-bg-card ring-2 ${index === 0 ? 'bg-teal ring-teal/20' : 'bg-border ring-transparent'} transition-all`} />
                         
                         <div>
                            <div className="flex items-center gap-3 mb-2">
                               <div className="text-[0.65rem] font-black text-text-muted uppercase tracking-[0.2em]">
                                 {index === 0 ? 'Latest Admission' : `Previous Session`} — {visit.action_datetime ? new Date(visit.action_datetime).toLocaleString() : 'Date N/A'}
                               </div>
                               <div className="h-px flex-1 bg-border/40" />
                            </div>

                            <div className={`bg-bg-elevated border border-border rounded-2xl p-5 shadow-lg transition-all hover:border-teal/30 group/visit
                              ${index === 0 ? 'border-l-4 border-l-brand-cyan' : 'opacity-80 hover:opacity-100'}`}>
                               <div className="font-bold text-[1.05rem] text-text-primary mb-1.5 group-hover/visit:text-teal transition-colors">
                                 Entry Diagnosis: {visit.diseas}
                               </div>
                               <p className="text-[0.82rem] text-text-secondary leading-relaxed mb-4">
                                 {visit.note || 'No additional clinical notes recorded for this session.'}
                               </p>
                               
                               <div className="flex flex-wrap items-center gap-3">
                                  <span className={`text-[0.6rem] font-bold px-2.5 py-1 rounded-lg border uppercase font-mono tracking-wider
                                    ${visit.emergency_level === 'CRITICAL' 
                                      ? 'text-red bg-red/10 border-red/20' 
                                      : 'text-teal bg-teal/10 border-teal/20'}`}>
                                    {visit.emergency_level}
                                  </span>
                                  <div className="h-4 w-px bg-border/60" />
                                  <span className="text-[0.7rem] text-text-muted font-mono flex items-center gap-1.5">
                                    <span className="text-[0.8rem]">👨‍⚕️</span> Physician: {visit.recommended_doctor || 'Auto-Assigned'}
                                  </span>
                               </div>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-10 py-20">
                   <div className="text-[4rem] opacity-10 mb-6 grayscale" aria-hidden="true">📋</div>
                   <h3 className="text-text-primary font-bold mb-2">No Profile Selected</h3>
                   <p className="text-text-muted text-[0.85rem] font-mono leading-relaxed max-w-[240px]">
                     Select a patient node from the registry to hydrate the clinical timeline.
                   </p>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default PatientHistory;
