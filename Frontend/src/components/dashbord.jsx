import React from 'react';
import useHospitalData from '../hooks/useHospitalData';
import DashboardView from './Pages/DashboardView';
import PriorityQueue from './Pages/PriorityQueue';
import PatientHistory from './Pages/PatientHistory';
import PatientSearch from './Pages/PatientSearch';
import RegisteredDoctors from './Pages/RegisteredDoctors';
import RegistrationModule from './Pages/RegistrationModule';

const Dashboard = ({ activeTab, setActiveTab }) => {
  const { patients, doctors, queue, history, registerPatientData, addDoctorData, serveNextPatient, refresh } = useHospitalData();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView patients={patients} doctors={doctors} queue={queue} onNavigate={setActiveTab} />;
      case 'registration':
        return (
          <RegistrationModule 
            onRegisterPatient={registerPatientData} 
            onAddDoctor={addDoctorData} 
            doctors={doctors}
            patients={patients}
            onNavigate={setActiveTab}
          />
        );
      case 'queue':
        return <PriorityQueue queue={queue} onServeNext={serveNextPatient} onNavigate={setActiveTab} />;
      case 'doctors':
        return <RegisteredDoctors doctors={doctors} />;
      case 'history':
        return <PatientHistory history={history} />;
      case 'search':
        return <PatientSearch bstRoot={null} patients={patients} />;
      default:
        return <DashboardView patients={patients} doctors={doctors} queue={queue} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="w-full">
      {renderActiveView()}
    </div>
  );
};

export default Dashboard;
