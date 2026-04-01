import { useState, useCallback, useEffect } from 'react';

// ================= HEAP (MAX HEAP) =================
const priorityMap = {
  CRITICAL: 4,
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1
};

const heapifyUp = (queue) => {
  let index = queue.length - 1;
  while (index > 0) {
    let parent = Math.floor((index - 1) / 2);
    if (priorityMap[queue[parent].emergency_level] >= priorityMap[queue[index].emergency_level]) break;
    [queue[parent], queue[index]] = [queue[index], queue[parent]];
    index = parent;
  }
};

const heapifyDown = (queue) => {
  let size = queue.length;
  let index = 0;

  while (true) {
    let left = 2 * index + 1;
    let right = 2 * index + 2;
    let largest = index;

    if (left < size && priorityMap[queue[left].emergency_level] > priorityMap[queue[largest].emergency_level])
      largest = left;

    if (right < size && priorityMap[queue[right].emergency_level] > priorityMap[queue[largest].emergency_level])
      largest = right;

    if (largest === index) break;

    [queue[index], queue[largest]] = [queue[largest], queue[index]];
    index = largest;
  }
};

const useHospitalData = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [queue, setQueue] = useState([]);
  const [history, setHistory] = useState([]); // Simplified DLL as array for React
  const [bstRoot, setBstRoot] = useState(null);

  const API_BASE = "http://localhost:8000/"; // Assuming PHP server runs directly inside the Backend folder

  const fetchData = useCallback(async () => {
    try {
      // Fetch Patients
      const patientRes = await fetch(`${API_BASE}getpatient.php`);
      const patientData = await patientRes.json();
      
      // Fetch Doctors
      let doctorData = [];
      try {
        const doctorRes = await fetch(`${API_BASE}get_doctors.php`);
        if (doctorRes.ok) doctorData = await doctorRes.json();
      } catch (e) {
        console.warn("Doctors API not found, starting with empty list.");
      }

      setPatients(patientData || []);
      setDoctors(doctorData || []);

      // Rebuild Heap
      const newQueue = [...(patientData || [])];
      newQueue.sort((a, b) => priorityMap[b.emergency_level] - priorityMap[a.emergency_level]);
      setQueue(newQueue);

      // Rebuild History
      setHistory([...(patientData || [])]);

    } catch (error) {
      console.error("Error fetching hospital data:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const registerPatientData = async (data) => {
    try {
      const response = await fetch(`${API_BASE}save_patient.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.status === "success") {
        await fetchData(); // Refresh data from server
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error registering patient:", error);
      return false;
    }
  };

  const addDoctorData = async (data) => {
    try {
      const response = await fetch(`${API_BASE}save_doctor.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.status === "success") {
        await fetchData(); // Refresh data from server
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error adding doctor:", error);
      return false;
    }
  };

  const serveNextPatient = async () => {
    if (queue.length === 0) return null;
    const nextPatient = queue[0];
    
    try {
      // Use form data since deletepatient.php expects $_POST['id']
      const formData = new FormData();
      formData.append('id', nextPatient.id);

      const response = await fetch(`${API_BASE}deletepatient.php`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (result.status === "success") {
        await fetchData(); // Refresh data from server
        return nextPatient;
      }
      return null;
    } catch (error) {
      console.error("Error serving next patient:", error);
      return null;
    }
  };

  return {
    patients,
    doctors,
    queue,
    history,
    registerPatientData,
    addDoctorData,
    serveNextPatient,
    refresh: fetchData
  };
};

export default useHospitalData;
