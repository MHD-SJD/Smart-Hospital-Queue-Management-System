import React, { useState } from 'react';

const AddDoctor = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', gender: '', specialization: '',
    availability: []
  });

  const [loading, setLoading] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleDay = (day) => {
    setFormData(prev => ({
      ...prev,
      availability: prev.availability.includes(day)
        ? prev.availability.filter(d => d !== day)
        : [...prev.availability, day]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.availability.length === 0) {
      alert("Select at least one day of availability.");
      return;
    }

    setLoading(true);
    const success = await onAdd(formData);
    setLoading(false);

    if (success) {
      alert("Infrastructure Updated: Doctor node provisioned to internal Graph.");
      setFormData({ name: '', email: '', phone: '', gender: '', specialization: '', availability: [] });
    } else {
      alert("Node Failure: Network protocol issue or server denial.");
    }
  };

  const selectStyle = "w-full bg-bg-elevated border border-border rounded-xl px-4 py-3 text-text-primary text-[0.88rem] focus:outline-none focus:border-green transition-all appearance-none cursor-pointer";

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Add Doctor</h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Register new doctor — Graph node creation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm h-fit">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
                 <div className="w-7 h-7 bg-green/10 text-green rounded-lg flex items-center justify-center text-[0.8rem]">➕</div>
                 New Doctor Registration
              </div>
              <span className="bg-bg-elevated border border-border rounded-lg px-2.5 py-1 text-[0.65rem] font-bold text-green tracking-wider uppercase">🕸 GRAPH NODE</span>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Doctor Name</label>
                <input 
                  name="name" value={formData.name} onChange={handleInputChange} required
                  className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-green transition-all" 
                  placeholder="e.g. Dr. Amal Perera" 
                />
              </div>
              
              <div className="space-y-2">
                <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Email</label>
                <input 
                  name="email" value={formData.email} onChange={handleInputChange} required type="email"
                  className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-green transition-all" 
                  placeholder="example@gmail.com" 
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Phone</label>
                <input 
                  name="phone" value={formData.phone} onChange={handleInputChange} required
                  className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-green transition-all" 
                  placeholder="07XXXXXXXX" 
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Gender</label>
                <div className="relative">
                  <select 
                    name="gender" value={formData.gender} onChange={handleInputChange} required
                    className={selectStyle}
                  >
                    <option value="" className="bg-slate-900">Select...</option>
                    <option className="bg-slate-900">Male</option>
                    <option className="bg-slate-900">Female</option>
                    <option className="bg-slate-900">Other</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted text-[0.6rem]">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Specialization</label>
                <div className="relative">
                  <select 
                    name="specialization" value={formData.specialization} onChange={handleInputChange} required
                    className={selectStyle}
                  >
                    <option value="" className="bg-slate-900">Select specialization...</option>
                    <option className="bg-slate-900">Cardiology</option>
                    <option className="bg-slate-900">Neurology</option>
                    <option className="bg-slate-900">Orthopaedics</option>
                    <option className="bg-slate-900">General</option>
                    <option className="bg-slate-900">Pulmonology</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted text-[0.6rem]">▼</div>
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Availability (Select Days)</label>
                <div className="flex flex-wrap gap-2.5">
                  {days.map(day => (
                     <div 
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`px-4 py-1.5 rounded-lg border cursor-pointer transition-all duration-200 font-mono text-[0.7rem] font-bold tracking-tight
                        ${formData.availability.includes(day) 
                          ? 'bg-green/15 text-green border-green/50 shadow-[0_4px_12px_rgba(0,229,160,0.1)]' 
                          : 'bg-bg-elevated border-border text-text-muted hover:border-border-glow hover:text-text-secondary'}`}
                    >
                      {day.substring(0, 3).toUpperCase()}
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                <button 
                  type="button"
                  onClick={() => setFormData({ name: '', email: '', phone: '', gender: '', specialization: '', availability: [] })}
                  className="px-6 py-2.5 rounded-xl bg-bg-elevated border border-border font-semibold text-[0.85rem] text-text-secondary hover:text-green hover:border-green transition-all"
                >
                  Clear
                </button>
                <button 
                  type="submit" disabled={loading}
                  className={`px-8 py-2.5 rounded-xl bg-green text-bg-base font-bold text-[0.85rem] shadow-[0_0_20px_rgba(0,229,160,0.3)] hover:shadow-[0_0_32px_rgba(0,229,160,0.5)] hover:-translate-y-0.5 transition-all flex items-center gap-2 ${loading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {loading ? 'Adding Node...' : '✔ Add Doctor Node'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
           <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3 font-display font-bold text-[0.9rem] text-green">
                 <span className="w-8 h-8 rounded-lg bg-green/10 flex items-center justify-center text-[0.9rem]">ℹ</span>
                 Clinical Topology
              </div>
              <p className="text-text-secondary text-[0.82rem] leading-relaxed">
                 Adding a doctor creates a new <span className="text-green font-bold">Node</span> in the clinical graph. This allows the system to:
              </p>
              <ul className="space-y-3">
                 {[
                   { t: 'Resource Routing', d: 'Automatically assign patients based on specialization logic.' },
                   { t: 'Availability Mapping', d: 'Calculate wait times using doctor duty schedules.' },
                   { t: 'Graph Relations', d: 'Link departments and personnel for real-time monitoring.' }
                 ].map((item, i) => (
                   <li key={i} className="space-y-1">
                      <div className="text-[0.7rem] font-black uppercase tracking-wider text-text-primary">{item.t}</div>
                      <div className="text-[0.75rem] text-text-muted">{item.d}</div>
                   </li>
                 ))}
              </ul>
              <div className="pt-4 border-t border-border">
                <div className="bg-bg-elevated p-3 rounded-xl border border-white/[0.03] space-y-2">
                   <div className="flex items-center justify-between text-[0.65rem] font-bold text-text-muted uppercase">
                      <span>Sync Status</span>
                      <span className="text-green">Online</span>
                   </div>
                   <div className="h-1 bg-green/20 rounded-full overflow-hidden">
                      <div className="h-full bg-green w-[85%] rounded-full shadow-[0_0_8px_rgba(0,229,160,0.4)]" />
                   </div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
