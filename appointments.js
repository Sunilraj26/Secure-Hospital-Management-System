const appointmentTableBody = document.getElementById('appointmentTableBody');
const appointmentDetails = document.getElementById('appointmentDetails');
const searchAppointment = document.getElementById('searchAppointment');
const filterDate = document.getElementById('filterDate');

let appointments = [
  {
    id: 'APT-101',
    patientName: 'Maya Chen',
    date: '2026-08-03',
    time: '09:00 AM',
    status: 'Pending',
    details: 'Routine cardiology consultation.'
  },
  {
    id: 'APT-102',
    patientName: 'David Singh',
    date: '2026-08-04',
    time: '11:30 AM',
    status: 'Approved',
    details: 'Orthopedic follow-up and x-ray review.'
  },
  {
    id: 'APT-103',
    patientName: 'Sara Lopez',
    date: '2026-08-05',
    time: '02:00 PM',
    status: 'Rejected',
    details: 'Pediatric consultation rescheduled.'
  }
];

function renderAppointments() {
  const query = searchAppointment.value.toLowerCase();
  const selectedDate = filterDate.value;

  const filtered = appointments.filter((appointment) => {
    const matchesQuery = appointment.id.toLowerCase().includes(query) || appointment.patientName.toLowerCase().includes(query);
    const matchesDate = !selectedDate || appointment.date === selectedDate;
    return matchesQuery && matchesDate;
  });

  appointmentTableBody.innerHTML = '';

  if (!filtered.length) {
    appointmentTableBody.innerHTML = '<tr><td colspan="6">No appointments found</td></tr>';
    return;
  }

  filtered.forEach((appointment) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${appointment.id}</td>
      <td>${appointment.patientName}</td>
      <td>${appointment.date}</td>
      <td>${appointment.time}</td>
      <td>${appointment.status}</td>
      <td>
        <button class="secondary-btn" data-action="approve">Approve</button>
        <button class="secondary-btn danger-btn" data-action="reject">Reject</button>
        <button class="secondary-btn" data-action="view">View</button>
      </td>
    `;

    row.querySelector('[data-action="approve"]').addEventListener('click', () => updateStatus(appointment.id, 'Approved'));
    row.querySelector('[data-action="reject"]').addEventListener('click', () => updateStatus(appointment.id, 'Rejected'));
    row.querySelector('[data-action="view"]').addEventListener('click', () => showDetails(appointment));
    appointmentTableBody.appendChild(row);
  });
}

function updateStatus(id, status) {
  appointments = appointments.map((appointment) => appointment.id === id ? { ...appointment, status } : appointment);
  renderAppointments();
}

function showDetails(appointment) {
  appointmentDetails.innerHTML = `
    <p><strong>Appointment ID:</strong> ${appointment.id}</p>
    <p><strong>Patient Name:</strong> ${appointment.patientName}</p>
    <p><strong>Date:</strong> ${appointment.date}</p>
    <p><strong>Time:</strong> ${appointment.time}</p>
    <p><strong>Status:</strong> ${appointment.status}</p>
    <p><strong>Details:</strong> ${appointment.details}</p>
  `;
}

searchAppointment.addEventListener('input', renderAppointments);
filterDate.addEventListener('change', renderAppointments);

renderAppointments();
