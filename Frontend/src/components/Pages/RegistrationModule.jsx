import React, { useState } from 'react';
import RegisterPatient from './RegisterPatient';
import DoctorRegister from './DoctorRegister';

const RegistrationModule = ({ onRegisterPatient, onAddDoctor, doctors, patients }) => {
  const [activeSubTab, setActiveSubTab] = useState('patient');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="font-display">
           <h1 className="text-[1.7rem] font-extrabold tracking-tight leading-[1.1]">Clinical <span className="text-brand-cyan">Registry</span></h1>
           <p className="text-text-secondary text-[0.82rem] mt-1">Provision new nodes to the hospital infrastructure</p>
        </div>

        <div className="flex p-1 bg-bg-card border border-border rounded-xl w-fit">
           <button 
             onClick={() => setActiveSubTab('patient')}
             className={`px-6 py-2 rounded-lg text-[0.75rem] font-black uppercase tracking-wider transition-all duration-300 ${activeSubTab === 'patient' ? 'bg-brand-cyan text-slate-900 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
           >
             Patient Node
           </button>
           <button 
             onClick={() => setActiveSubTab('doctor')}
             className={`px-6 py-2 rounded-lg text-[0.75rem] font-black uppercase tracking-wider transition-all duration-300 ${activeSubTab === 'doctor' ? 'bg-green text-slate-900 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
           >
             Doctor Node
           </button>
        </div>
      </div>

      <div className="mt-8">
        {activeSubTab === 'patient' ? (
          <RegisterPatient onRegister={onRegisterPatient} doctors={doctors} patients={patients} />
        ) : (
          <DoctorRegister onAdd={onAddDoctor} />
        )}
      </div>
    </div>
  );
};

export default RegistrationModule;
