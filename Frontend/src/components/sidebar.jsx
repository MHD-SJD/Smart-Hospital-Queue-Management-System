import React from 'react';

const Sidebar = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Monitor Dashboard', icon: '📊', section: 'System Control' },
    { id: 'registration', label: 'Clinical Registry', icon: '🧬' },
    { id: 'queue', label: 'Live Priority', icon: '⚖️', badge: 'Live', badgeColor: 'rose' },
    { id: 'doctors', label: 'Personnel Details', icon: '🏢' },
    { id: 'history', label: 'Visit History', icon: '🕰️' },
    { id: 'search', label: 'Search Records', icon: '🔎' },
  ];

  return (
    <aside className="w-72 bg-slate-900 border-r border-white/[0.03] flex flex-col min-h-screen sticky top-0 left-0 transition-all duration-300 pointer-events-auto">
      {/* Sidebar Header branding (Optional duplicate for standalone sidebar look) */}
      <div className="p-8 pb-4 shrink-0">
         <div className="flex items-center gap-3 group opacity-90">
            <div className="w-10 h-10 bg-brand-cyan/10 rounded-2xl flex items-center justify-center text-brand-cyan border border-brand-cyan/20">
               <span className="text-[1.2rem]">🔬</span>
            </div>
            <div className="font-display font-black text-lg tracking-tight leading-none text-slate-200">
               Medi<span className="text-brand-cyan">Core</span>
            </div>
         </div>
      </div>

      <nav className="flex-1 overflow-y-auto mt-4 px-4 custom-scrollbar">
        {navItems.map((item, index) => (
          <React.Fragment key={item.id}>
            {item.section && (
              <div className="font-mono text-[0.6rem] font-black tracking-[0.2em] uppercase text-slate-600 mt-8 mb-3 pl-4">
                {item.section}
              </div>
            )}
            <div
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer group transition-all duration-300 relative
                ${activeTab === item.id 
                  ? 'bg-gradient-to-r from-brand-cyan/10 to-transparent text-brand-cyan shadow-[inset_1px_1px_32px_rgba(34,211,238,0.05)] border-r-2 border-brand-cyan' 
                  : 'text-slate-400 hover:bg-white/[0.02] hover:text-slate-200'}`}
            >
              <span className={`text-[1.1rem] transition-transform duration-300 group-hover:scale-110 ${activeTab === item.id ? 'opacity-100' : 'opacity-40'}`}>{item.icon}</span>
              <span className="font-display text-[0.88rem] font-bold tracking-tight">{item.label}</span>
              
              {item.badge && (
                <span className={`ml-auto px-1.5 py-0.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-500 font-mono text-[0.6rem] font-black`}>
                   {item.badge}
                </span>
              )}

              {activeTab === item.id && (
                 <div className="absolute inset-y-2 left-0 w-1 bg-brand-cyan rounded-full animate-pulse-glow" />
              )}
            </div>
          </React.Fragment>
        ))}
      </nav>

      <div className="p-8 border-t border-white/[0.03] space-y-4">
         <div className="bg-slate-800/40 border border-white/[0.03] rounded-2xl p-4 flex items-center justify-between group">
            <div className="flex items-center gap-3">
               <div className="w-3 h-3 bg-brand-cyan rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
               <div className="text-[0.7rem] font-mono font-bold text-slate-400">Node Cluster: v.1.4</div>
            </div>
            <div className="text-[0.8rem] opacity-0 group-hover:opacity-100 transition-opacity">⚡</div>
         </div>
      </div>
    </aside>
  );
};

export default Sidebar;
