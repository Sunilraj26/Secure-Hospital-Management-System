const form = document.querySelector('.stacked-form');
const doctorList = document.querySelector('.doctor-list');
const searchInput = document.querySelector('.search-row input');
const saveButton = form.querySelector('button[type="submit"]');
const updateButton = form.querySelectorAll('button')[1];
const deleteButton = form.querySelectorAll('button')[2];

let doctors = [
  {
    id: 'D-101',
    name: 'Dr. Asha Kumar',
    specialization: 'Cardiology',
    qualification: 'MD, DM',
    department: 'Cardiology',
    phone: '+91 98765 43210',
    email: 'doctor@clinic.com',
    experience: '10 years',
    availableTime: '09:00 AM - 05:00 PM'
  },
  {
    id: 'D-102',
    name: 'Dr. Ravi Sharma',
    specialization: 'Neurology',
    qualification: 'MBBS, DM',
    department: 'Neurology',
    phone: '+91 91234 56789',
    email: 'ravi@clinic.com',
    experience: '8 years',
    availableTime: '10:00 AM - 06:00 PM'
  }
];

let editingIndex = null;
let editingDoctorId = null;

function renderDoctors(filter = '') {
  const query = filter.toLowerCase();
  const visibleDoctors = doctors.filter((doctor) => {
    return doctor.name.toLowerCase().includes(query) || doctor.specialization.toLowerCase().includes(query);
  });

  doctorList.innerHTML = '';

  if (!visibleDoctors.length) {
    doctorList.innerHTML = '<div class="doctor-item"><strong>No doctors found</strong></div>';
    return;
  }

  visibleDoctors.forEach((doctor, index) => {
    const item = document.createElement('div');
    item.className = 'doctor-item';

    item.innerHTML = `
      <div>
        <strong>${doctor.name}</strong>
        <p>${doctor.specialization} · ${doctor.qualification}</p>
      </div>
      <div class="doctor-actions">
        <button type="button" class="secondary-btn edit-btn">Edit</button>
        <button type="button" class="secondary-btn danger-btn delete-btn">Delete</button>
      </div>
    `;

    item.querySelector('.edit-btn').addEventListener('click', () => startEdit(doctor));
    item.querySelector('.delete-btn').addEventListener('click', () => deleteDoctor(doctor.id));
    doctorList.appendChild(item);
  });
}

function fillForm(doctor) {
  document.getElementById('doctorId').value = doctor.id;
  document.getElementById('doctorName').value = doctor.name;
  document.getElementById('specialization').value = doctor.specialization;
  document.getElementById('qualification').value = doctor.qualification;
  document.getElementById('department').value = doctor.department;
  document.getElementById('phone').value = doctor.phone;
  document.getElementById('email').value = doctor.email;
  document.getElementById('experience').value = doctor.experience;
  document.getElementById('availableTime').value = doctor.availableTime;
}

function clearForm() {
  form.reset();
  editingIndex = null;
  editingDoctorId = null;
  saveButton.textContent = 'Save';
  updateButton.textContent = 'Update';
  updateButton.style.display = 'inline-block';
  deleteButton.style.display = 'inline-block';
}

function collectDoctorFromForm() {
  const doctor = {
    id: document.getElementById('doctorId').value.trim(),
    name: document.getElementById('doctorName').value.trim(),
    specialization: document.getElementById('specialization').value.trim(),
    qualification: document.getElementById('qualification').value.trim(),
    department: document.getElementById('department').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    experience: document.getElementById('experience').value.trim(),
    availableTime: document.getElementById('availableTime').value.trim()
  };

  if (!doctor.id || !doctor.name || !doctor.specialization || !doctor.qualification || !doctor.department || !doctor.phone || !doctor.email || !doctor.experience || !doctor.availableTime) {
    return null;
  }

  return doctor;
}

function startEdit(doctor) {
  editingDoctorId = doctor.id;
  editingIndex = doctors.findIndex((item) => item.id === doctor.id);
  fillForm(doctor);
  saveButton.textContent = 'Save';
  updateButton.textContent = 'Update';
  updateButton.style.display = 'inline-block';
  deleteButton.style.display = 'inline-block';
}

function updateDoctor(doctor) {
  if (editingIndex === null || editingDoctorId === null) return;
  doctors[editingIndex] = doctor;
  renderDoctors(searchInput.value);
  clearForm();
}

function deleteDoctor(id) {
  doctors = doctors.filter((doctor) => doctor.id !== id);
  renderDoctors(searchInput.value);
  if (editingDoctorId === id || editingIndex !== null) {
    clearForm();
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const doctor = collectDoctorFromForm();
  if (!doctor) return;

  if (editingIndex !== null && editingDoctorId) {
    doctors[editingIndex] = doctor;
  } else {
    doctors.unshift(doctor);
  }

  renderDoctors(searchInput.value);
  clearForm();
});

updateButton.addEventListener('click', (event) => {
  event.preventDefault();

  const doctor = collectDoctorFromForm();
  if (!doctor) return;

  updateDoctor(doctor);
});

deleteButton.addEventListener('click', (event) => {
  event.preventDefault();
  if (editingIndex === null || editingDoctorId === null) return;
  deleteDoctor(editingDoctorId);
});

searchInput.addEventListener('input', (event) => {
  renderDoctors(event.target.value);
});

renderDoctors();
clearForm();
