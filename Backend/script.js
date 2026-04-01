

  /* ============================================================ NAVIGATION ============================================================ */
  function navigate(section, el) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById('section-' + section).classList.add('active');
    if (el) el.classList.add('active');
    renderSection(section);
  }

  function renderSection(section) {
    if (section === 'dashboard')     renderDashboard();
    if (section === 'queue')         renderQueue();
    if (section === 'doctors')       renderDoctors();
    if (section === 'history')       renderHistory();
    if (section === 'search')        renderSearch();
    if (section === 'visualization') renderVisualization();
  }

  // ================= GLOBAL STATE =================
let patients = [];
let doctors = [];
let queue = []; // heap
let historyDLL = null;
let bstRoot = null;

// ================= API BASE =================
const API = {
  patients: "get_patient.php",
  savePatient: "save_patient.php",
  updatePatient: "update_patien.php",
  deletePatient: "delete_patient.php",

  doctors: "get_doctor.php",
  saveDoctor: "save_doctor.php",
  updateDoctor: "update_doctor.php",
  deleteDoctor: "delete_doctor.php"
};

// ================= HEAP (MAX HEAP) =================
const priorityMap = {
  CRITICAL: 4,
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1
};

function heapifyUp(index) {
  while (index > 0) {
    let parent = Math.floor((index - 1) / 2);
    if (queue[parent].priority >= queue[index].priority) break;
    [queue[parent], queue[index]] = [queue[index], queue[parent]];
    index = parent;
  }
}

function heapifyDown(index) {
  let size = queue.length;

  while (true) {
    let left = 2 * index + 1;
    let right = 2 * index + 2;
    let largest = index;

    if (left < size && queue[left].priority > queue[largest].priority)
      largest = left;

    if (right < size && queue[right].priority > queue[largest].priority)
      largest = right;

    if (largest === index) break;

    [queue[index], queue[largest]] = [queue[largest], queue[index]];
    index = largest;
  }
}

function insertHeap(patient) {
  queue.push(patient);
  heapifyUp(queue.length - 1);
}

function extractMax() {
  if (queue.length === 0) return null;
  let max = queue[0];
  queue[0] = queue.pop();
  heapifyDown(0);
  return max;
}

// ================= DLL =================
class DLLNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
  }

  insert(data) {
    let node = new DLLNode(data);
    if (!this.head) {
      this.head = node;
      return;
    }

    let temp = this.head;
    while (temp.next) temp = temp.next;
    temp.next = node;
    node.prev = temp;
  }

  traverse() {
    let temp = this.head;
    let list = [];
    while (temp) {
      list.push(temp.data);
      temp = temp.next;
    }
    return list;
  }
}

// ================= BST =================
class BSTNode {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

function insertBST(root, data) {
  if (!root) return new BSTNode(data);

  if (data.id < root.data.id)
    root.left = insertBST(root.left, data);
  else
    root.right = insertBST(root.right, data);

  return root;
}

function searchBST(root, key) {
  if (!root) return null;

  if (root.data.id == key || root.data.name.toLowerCase().includes(key.toLowerCase()))
    return root.data;

  if (key < root.data.id)
    return searchBST(root.left, key);
  else
    return searchBST(root.right, key);
}

// ================= GRAPH =================
let doctorGraph = {};

function buildGraph() {
  doctorGraph = {};

  doctors.forEach(doc => {
    doctorGraph[doc.specialization] ??= [];
    doctorGraph[doc.specialization].push(doc);
  });
}

function recommendDoctor(disease) {
  for (let key in doctorGraph) {
    if (disease.toLowerCase().includes(key.toLowerCase())) {
      return doctorGraph[key][0].name;
    }
  }
  return "General Doctor";
}

// ================= LOAD DATA =================
async function loadPatients() {
  let res = await fetch(API.patients);
  patients = await res.json();

  queue = [];
  historyDLL = new DoublyLinkedList();
  bstRoot = null;

  patients.forEach(p => {
    let obj = {
      ...p,
      priority: priorityMap[p.emergency_level]
    };

    insertHeap(obj);
    historyDLL.insert(obj);
    bstRoot = insertBST(bstRoot, obj);
  });

  renderQueue();
  renderHistory();
}

async function loadDoctors() {
  let res = await fetch(API.doctors);
  doctors = await res.json();
  buildGraph();
  renderDoctors();
}

// ================= REGISTER PATIENT =================
async function registerPatient() {
  let data = {
    name: fName.value,
    age: fAge.value,
    gender: fGender.value,
    diseas: fDisease.value,
    emergency_level: fEmergency.value,
    recommended_doctor: fDoctor.value || recommendDoctor(fDisease.value),
    additional_note: fNotes.value
  };

  await fetch(API.savePatient, {
    method: "POST",
    body: JSON.stringify(data)
  });

  loadPatients();
  clearForm();
}

// ================= ADD DOCTOR =================
async function addDoctor() {
  let data = {
    name: dName.value,
    email: dEmail.value,
    phone: dPhone.value,
    gender: dGender.value,
    specialization: dSpecialization.value
  };

  await fetch(API.saveDoctor, {
    method: "POST",
    body: JSON.stringify(data)
  });

  loadDoctors();
}

// ================= DELETE =================
async function deletePatient(id) {
  await fetch(API.deletePatient, {
    method: "POST",
    body: JSON.stringify({ id })
  });
  loadPatients();
}

async function deleteDoctor(id) {
  await fetch(API.deleteDoctor, {
    method: "POST",
    body: JSON.stringify({ doctor_id: id })
  });
  loadDoctors();
}

// ================= SEARCH =================
function doSearch() {
  let key = document.getElementById("searchInput").value;
  let result = searchBST(bstRoot, key);

  let container = document.getElementById("searchResults");

  if (!result) {
    container.innerHTML = "Not found";
    return;
  }

  container.innerHTML = `
    <div class="queue-item">
      <b>${result.name}</b> - ${result.diseas}
    </div>
  `;
}

// ================= SERVE NEXT =================
function serveNext() {
  let p = extractMax();
  alert("Serving: " + p.name);
  renderQueue();
}

// ================= RENDER =================
function renderQueue() {
  let el = document.getElementById("fullQueueList");
  if (!el) return;

  el.innerHTML = "";

  queue.forEach(p => {
    el.innerHTML += `
      <div class="queue-item">
        ${p.name} (${p.emergency_level})
      </div>
    `;
  });
}

function renderDoctors() {
  let el = document.getElementById("allDoctorGrid");
  if (!el) return;

  el.innerHTML = "";

  doctors.forEach(d => {
    el.innerHTML += `
      <div class="doctor-card">
        <b>${d.name}</b><br>
        ${d.specialization}
        <button onclick="deleteDoctor(${d.doctor_id})">Delete</button>
      </div>
    `;
  });
}

function renderHistory() {
  let el = document.getElementById("patientHistoryList");
  if (!el) return;

  el.innerHTML = "";

  historyDLL.traverse().forEach(p => {
    el.innerHTML += `<div>${p.name}</div>`;
  });
}

// ================= INIT =================
window.onload = () => {
  loadPatients();
  loadDoctors();
};