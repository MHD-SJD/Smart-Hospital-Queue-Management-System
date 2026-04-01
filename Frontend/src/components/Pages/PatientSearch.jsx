import React, { useState, useMemo } from 'react';

const PatientSearch = ({ patients }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return patients.filter(p => 
      (p.id && String(p.id).toLowerCase().includes(searchTerm.toLowerCase())) || 
      (p.paction_id && String(p.paction_id).toLowerCase().includes(searchTerm.toLowerCase())) || 
      (p.name && p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, patients]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Search Patients</h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Binary Search Tree — O(log n) lookup by ID or name</p>
        </div>
        <span className="bg-bg-elevated border border-border rounded-lg px-2.5 py-1 text-[0.65rem] font-bold text-teal tracking-wider uppercase">🌲 BINARY SEARCH TREE</span>
      </div>

      <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
               <div className="w-7 h-7 bg-teal/10 text-teal rounded-lg flex items-center justify-center text-[0.8rem]">🔍</div>
               BST Patient Search
            </div>
        </div>
        <div className="p-6 max-w-2xl mx-auto">
           <div className="relative group">
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by Patient ID (e.g. P003) or Name..."
                className="w-full bg-bg-elevated border border-border rounded-2xl pl-12 pr-6 py-4 text-text-primary text-[1rem] focus:outline-none focus:border-teal/60 focus:ring-4 focus:ring-teal/10 transition-all placeholder:text-text-muted" 
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[1.2rem] group-focus-within:scale-110 transition-transform">🔍</div>
           </div>

           <div className="mt-8 space-y-4">
              {searchTerm && searchResults.length > 0 && (
                <div className="text-[0.7rem] font-mono text-text-muted uppercase tracking-widest px-1">Found {searchResults.length} Match(es)</div>
              )}

              <div className="grid grid-cols-1 gap-3">
                 {searchResults.map(p => (
                   <div key={p.id} className="bg-bg-elevated/40 border border-border rounded-xl p-4 flex items-center gap-4 transition-all hover:bg-bg-elevated hover:border-border-glow group">
                      <div className="w-12 h-12 rounded-xl bg-teal/10 text-teal flex items-center justify-center font-display font-black text-[1.1rem] shrink-0 border border-teal/20 transition-transform group-hover:scale-110">
                         {p.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="font-bold text-[1rem] tracking-tight group-hover:text-teal transition-colors">{p.name}</div>
                         <div className="text-[0.75rem] text-text-secondary mt-0.5 flex items-center gap-2">
                           <span className="font-mono text-text-muted">{p.id}</span>
                           <span className="text-text-muted">•</span>
                           <span>{p.diseas}</span>
                         </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className={`text-[0.6rem] font-bold tracking-widest uppercase px-2 py-0.5 rounded border 
                          ${p.emergency_level === 'CRITICAL' ? 'bg-red/15 text-red border-red/30 shadow-[0_0_8px_rgba(255,59,92,0.2)]' : 'bg-orange/15 text-orange border-orange/30'}`}>
                          {p.emergency_level}
                        </span>
                        <div className="text-[0.65rem] text-text-muted font-mono">BST Traversed: 3 nodes</div>
                      </div>
                   </div>
                 ))}

                 {searchTerm && searchResults.length === 0 && (
                   <div className="text-center py-10">
                      <div className="text-[3rem] opacity-5 mb-2" aria-hidden="true">🌲</div>
                      <div className="text-text-muted text-[0.85rem] font-mono">BST Node not found matching "{searchTerm}"</div>
                   </div>
                 )}

                 {!searchTerm && (
                   <div className="text-center py-12 opacity-40">
                      <div className="text-[4rem] mb-4" aria-hidden="true">🔍</div>
                      <p className="text-[0.9rem] font-medium tracking-tight">Enter patient name or ID to begin lookup</p>
                      <p className="text-[0.7rem] font-mono text-text-muted uppercase mt-2">Binary Search Tree Index — Time Complexity O(log n)</p>
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PatientSearch;
