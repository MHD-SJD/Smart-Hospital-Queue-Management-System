import React, { useState, useEffect } from 'react';

const RegisterPatient = ({ onRegister, doctors = [], patients = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    diseas: '',
    doctor: '',
    emergency_level: 'MEDIUM',
    note: '',
    paction_id: '',
    action_datetime: new Date().toISOString().slice(0, 16) // Default to current time in YYYY-MM-DDTHH:mm format
  });

  const [loading, setLoading] = useState(false);

  const diseases = [
    'Cardiac Arrest', 'Stroke', 'Fracture', 'High Fever', 'Respiratory Distress', 
    'Appendicitis', 'Diabetic Emergency', 'Routine Check-Up', 'Hypertension'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const selectPriority = (level) => {
    setFormData(prev => ({ ...prev, emergency_level: level }));
  };

  // Auto-fill & Auto-clear Logic
  useEffect(() => {
    if (formData.paction_id && formData.paction_id.trim() !== '') {
      // Find the most recent record for this ID
      const existingPatient = [...patients]
        .reverse()
        .find(p => p.paction_id === formData.paction_id);
      
      if (existingPatient) {
        setFormData(prev => ({
          ...prev,
          name: existingPatient.name || prev.name,
          age: existingPatient.age || prev.age,
          gender: existingPatient.gender || prev.gender,
        }));
      } else {
        // If ID is not in database, clear the profile fields but keep the ID
        setFormData(prev => ({
          ...prev,
          name: '',
          age: '',
          gender: ''
        }));
      }
    } else if (formData.paction_id === '') {
      // Full clear if the ID field is empty
      setFormData({
        name: '', 
        age: '', 
        gender: '', 
        diseas: '', 
        doctor: '', 
        emergency_level: 'MEDIUM', 
        note: '', 
        paction_id: '',
        action_datetime: new Date().toISOString().slice(0, 16)
      });
    }
  }, [formData.paction_id, patients]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Map 'doctor' to 'recommended_doctor' and 'note' to 'additional_note' as per PHP expectations
    const payload = {
      ...formData,
      recommended_doctor: formData.doctor,
      additional_note: formData.note
    };
    const success = await onRegister(payload);
    setLoading(false);
    
    if (success) {
      setFormData({
        name: '', age: '', gender: '', diseas: '', doctor: '', emergency_level: 'MEDIUM', note: '', paction_id: '',
        action_datetime: new Date().toISOString().slice(0, 16)
      });
      alert("Node Provisioned: Patient data synchronized with clinical cluster.");
    } else {
      alert("Provisioning Failed: Check network connectivity or server logs.");
    }
  };

  const priorityOptions = [
    { level: 'CRITICAL', label: '🔴 CRITICAL', color: 'red' },
    { level: 'HIGH', label: '🟠 HIGH', color: 'orange' },
    { level: 'MEDIUM', label: '🟡 MEDIUM', color: 'yellow' },
    { level: 'LOW', label: '🟢 LOW', color: 'green' },
  ];

  const selectStyle = "w-full bg-bg-elevated border border-border rounded-xl px-4 py-3 text-text-primary text-[0.88rem] focus:outline-none focus:border-teal transition-all appearance-none cursor-pointer";

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Register Patient</h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Add new patient — Heap will auto-assign priority position</p>
        </div>
      </div>

      <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2.5 font-display font-bold text-[0.95rem]">
               <div className="w-7 h-7 bg-teal/10 text-teal rounded-lg flex items-center justify-center text-[0.8rem]">➕</div>
               New Patient Registration
            </div>
            <span className="bg-bg-elevated border border-border rounded-lg px-2.5 py-1 text-[0.65rem] font-bold text-teal tracking-wider uppercase">⛰ Inserts into HEAP</span>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Patient ID (NIC / Reg No)</label>
              <input 
                name="paction_id" value={formData.paction_id} onChange={handleInputChange} required
                className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-teal transition-all placeholder:text-text-muted" 
                placeholder="e.g. P10023 / 980123456V" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Patient Full Name</label>
              <input 
                name="name" value={formData.name} onChange={handleInputChange} required
                className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-teal transition-all placeholder:text-text-muted" 
                placeholder="e.g. Amal Perera" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Admission Date & Time</label>
              <input 
                name="action_datetime" type="datetime-local" value={formData.action_datetime} onChange={handleInputChange} required
                className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-teal transition-all" 
              />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Age</label>
              <input 
                name="age" value={formData.age} onChange={handleInputChange} required type="number" min="0" max="120"
                className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-teal transition-all placeholder:text-text-muted" 
                placeholder="e.g. 34" 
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
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Disease / Diagnosis</label>
              <div className="relative">
                <select 
                  name="diseas" value={formData.diseas} onChange={handleInputChange} required
                  className={selectStyle}
                >
                  <option value="" className="bg-slate-900">Select condition...</option>
                  {diseases.map(d => <option key={d} className="bg-slate-900">{d}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted text-[0.6rem]">▼</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Recommended Doctor</label>
              <div className="relative">
                <select 
                  name="doctor" value={formData.doctor} onChange={handleInputChange}
                  className={selectStyle}
                >
                  <option value="" className="bg-slate-900">Auto-assign via Cluster...</option>
                  {doctors.map(d => (
                    <option key={d.doctor_id} value={d.name} className="bg-slate-900">
                      {d.name} — {d.specialization}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted text-[0.6rem]">▼</div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Emergency Level — Heap Priority</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {priorityOptions.map(opt => (
                   <div 
                    key={opt.level}
                    onClick={() => selectPriority(opt.level)}
                    className={`px-3 py-2.5 rounded-xl border-2 text-center cursor-pointer transition-all duration-300 font-mono font-bold text-[0.8rem]
                      ${formData.emergency_level === opt.level 
                        ? `bg-teal/20 text-teal border-teal/60 shadow-[0_0_20px_rgba(0,210,200,0.2)] scale-[1.02]` 
                        : 'bg-bg-elevated border-border text-text-muted hover:border-border-glow hover:text-text-secondary opacity-60'}`}
                  >
                    {opt.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="font-mono text-[0.65rem] text-text-muted uppercase tracking-widest">Additional Notes</label>
              <input 
                name="note" value={formData.note} onChange={handleInputChange}
                className="w-full bg-bg-elevated border border-border rounded-xl px-4 py-2.5 text-text-primary text-[0.88rem] focus:outline-none focus:border-teal transition-all placeholder:text-text-muted" 
                placeholder="e.g. Allergic to penicillin, on blood thinners..." 
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button 
                type="button"
                onClick={() => setFormData({ name: '', age: '', gender: '', diseas: '', doctor: '', emergency_level: 'MEDIUM', note: '', paction_id: '', action_datetime: new Date().toISOString().slice(0, 16) })}
                className="px-6 py-2.5 rounded-xl bg-bg-elevated border border-border font-semibold text-[0.85rem] text-text-secondary hover:text-teal hover:border-teal transition-all"
              >
                Clear
              </button>
              <button 
                type="submit" disabled={loading}
                className={`px-8 py-2.5 rounded-xl bg-teal text-bg-base font-bold text-[0.85rem] shadow-[0_0_20px_rgba(0,210,200,0.3)] hover:shadow-[0_0_32px_rgba(0,210,200,0.5)] hover:-translate-y-0.5 transition-all flex items-center gap-2 ${loading ? 'opacity-70 cursor-wait' : ''}`}
              >
                {loading ? 'Processing...' : '⚡ Register & Insert to Queue'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPatient;
