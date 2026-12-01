const STORAGE_KEY = "medicare_hub_state_v1";

const ALL_TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
];

function getDefaultState() {
  return {
    doctors: [
      {
        id: 1,
        name: "Dr. Elena Rostova",
        specialty: "Cardiology",
        qualification: "MD, FACC",
        experience: "12 yrs",
        rating: 4.9,
        fee: 800,
        availability: "Available Now",
        online: true,
        slots: ["09:00 AM", "10:00 AM", "02:00 PM", "03:30 PM"],
        bio: "Preventive cardiology, hypertension management, and non-invasive diagnostics.",
        color: "#0d9488",
      },
      {
        id: 2,
        name: "Dr. Rohan Deshmukh",
        specialty: "General Medicine",
        qualification: "MBBS, MD",
        experience: "9 yrs",
        rating: 4.8,
        fee: 500,
        availability: "Available Now",
        online: true,
        slots: ["09:00 AM", "11:30 AM", "02:00 PM", "05:00 PM"],
        bio: "Primary care, acute fever/infection care, and chronic lifestyle conditions.",
        color: "#0284c7",
      },
      {
        id: 3,
        name: "Dr. Meera Kulkarni",
        specialty: "Dermatology",
        qualification: "MD Dermatology",
        experience: "8 yrs",
        rating: 4.9,
        fee: 650,
        availability: "Today",
        online: true,
        slots: ["10:00 AM", "11:30 AM", "03:30 PM"],
        bio: "Clinical dermatology, eczema, acne care, and tele-dermatology consults.",
        color: "#7c3aed",
      },
      {
        id: 4,
        name: "Dr. Vikram Joshi",
        specialty: "Orthopedics",
        qualification: "MS Ortho",
        experience: "14 yrs",
        rating: 4.7,
        fee: 750,
        availability: "Today",
        online: true,
        slots: ["11:30 AM", "02:00 PM", "05:00 PM"],
        bio: "Sports injuries, joint pain management, and post-operative rehabilitation.",
        color: "#ea580c",
      },
      {
        id: 5,
        name: "Dr. Ananya Sen",
        specialty: "Pediatrics",
        qualification: "MD Pediatrics",
        experience: "11 yrs",
        rating: 4.9,
        fee: 600,
        availability: "This Week",
        online: true,
        slots: ["09:00 AM", "10:00 AM", "03:30 PM"],
        bio: "Child nutrition, immunizations, and pediatric respiratory care.",
        color: "#db2777",
      },
      {
        id: 6,
        name: "Dr. Kabir Malhotra",
        specialty: "Neurology",
        qualification: "DM Neurology",
        experience: "15 yrs",
        rating: 4.8,
        fee: 950,
        availability: "This Week",
        online: true,
        slots: ["02:00 PM", "03:30 PM", "05:00 PM"],
        bio: "Migraine disorders, sleep neurology, and nerve conduction evaluation.",
        color: "#2563eb",
      },
    ],
    appointments: [
      {
        id: 101,
        patientName: "Aarav Sharma",
        doctorId: 1,
        doctorName: "Dr. Elena Rostova",
        specialty: "Cardiology",
        date: "2026-11-25",
        time: "10:00 AM",
        type: "Video",
        status: "Confirmed",
        notes: "Routine blood pressure review and ECG follow-up.",
        chat: [
          {
            sender: "Dr. Elena Rostova",
            text: "Hello Aarav, please keep your recent BP readings handy for our call.",
            time: "09:45 AM",
          },
        ],
      },
      {
        id: 102,
        patientName: "Aarav Sharma",
        doctorId: 3,
        doctorName: "Dr. Meera Kulkarni",
        specialty: "Dermatology",
        date: "2026-11-26",
        time: "03:30 PM",
        type: "In-Person",
        status: "Pending",
        notes: "Seasonal skin allergy check.",
        chat: [],
      },
      {
        id: 103,
        patientName: "Neha Patil",
        doctorId: 1,
        doctorName: "Dr. Elena Rostova",
        specialty: "Cardiology",
        date: "2026-11-25",
        time: "02:00 PM",
        type: "Video",
        status: "Pending",
        notes: "Mild palpitations after exercise.",
        chat: [],
      },
      {
        id: 104,
        patientName: "Aarav Sharma",
        doctorId: 2,
        doctorName: "Dr. Rohan Deshmukh",
        specialty: "General Medicine",
        date: "2026-11-18",
        time: "11:30 AM",
        type: "Video",
        status: "Completed",
        notes: "Annual preventive wellness consultation.",
        chat: [],
      },
    ],
    prescriptions: [
      {
        id: 201,
        patientName: "Aarav Sharma",
        doctorName: "Dr. Rohan Deshmukh",
        date: "2026-11-18",
        medication: "Vitamin D3 60,000 IU",
        dosage: "1 capsule once weekly for 8 weeks",
        instructions: "Take after lunch with water.",
      },
      {
        id: 202,
        patientName: "Aarav Sharma",
        doctorName: "Dr. Elena Rostova",
        date: "2026-11-10",
        medication: "Telmisartan 20mg",
        dosage: "1 tablet every morning",
        instructions: "Log blood pressure twice a week.",
      },
    ],
    staff: [
      {
        id: 301,
        name: "Priya Nair",
        role: "Registered Nurse",
        department: "Cardiology",
        shift: "Morning (07:00 - 15:00)",
        phone: "+91 98201 44512",
        email: "priya.nair@medicarehub.org",
        status: "Active",
      },
      {
        id: 302,
        name: "Siddharth Rao",
        role: "Lab Technician",
        department: "Diagnostics",
        shift: "Day (09:00 - 17:00)",
        phone: "+91 98201 77831",
        email: "siddharth.rao@medicarehub.org",
        status: "Active",
      },
      {
        id: 303,
        name: "Kavita Verma",
        role: "Receptionist",
        department: "Front Desk",
        shift: "Morning (07:00 - 15:00)",
        phone: "+91 98201 33019",
        email: "kavita.verma@medicarehub.org",
        status: "Active",
      },
      {
        id: 304,
        name: "Imran Shaikh",
        role: "Pharmacist",
        department: "Pharmacy",
        shift: "Evening (15:00 - 23:00)",
        phone: "+91 98201 90442",
        email: "imran.shaikh@medicarehub.org",
        status: "On Leave",
      },
      {
        id: 305,
        name: "Ritu Agarwal",
        role: "Clinic Admin",
        department: "Operations",
        shift: "Day (09:00 - 17:00)",
        phone: "+91 98201 66109",
        email: "ritu.agarwal@medicarehub.org",
        status: "Active",
      },
    ],
    labs: [
      { id: 401, patientName: "Aarav Sharma", testName: "Complete Blood Count (CBC)", orderedBy: "Dr. Rohan Deshmukh", date: "2026-11-24", status: "Completed" },
      { id: 402, patientName: "Aarav Sharma", testName: "Lipid Profile", orderedBy: "Dr. Elena Rostova", date: "2026-11-25", status: "In Progress" },
      { id: 403, patientName: "Neha Patil", testName: "Thyroid Panel (TSH)", orderedBy: "Dr. Elena Rostova", date: "2026-11-25", status: "Pending" },
    ],
    pharmacy: [
      { id: 501, patientName: "Aarav Sharma", medication: "Telmisartan 20mg (30 tabs)", status: "Dispatched" },
      { id: 502, patientName: "Neha Patil", medication: "Magnesium Glycinate 200mg", status: "Preparing" },
    ],
    rooms: [
      { id: 601, name: "Consult Room 101", type: "Cardiology", status: "Occupied" },
      { id: 602, name: "Consult Room 102", type: "General Medicine", status: "Available" },
      { id: 603, name: "Telehealth Booth A", type: "Video Consult", status: "Available" },
      { id: 604, name: "Sample Collection Bay", type: "Diagnostics", status: "Cleaning" },
    ],
    announcements: [
      { id: 701, title: "Weekend Vaccination Drive", date: "2026-11-24", message: "Walk-in flu vaccines available Saturday 9 AM – 2 PM at Wing B." },
      { id: 702, title: "Extended Telehealth Hours", date: "2026-11-22", message: "Video consultations are now open until 8:00 PM on weekdays." },
    ],
  };
}

let state = loadState();
let session = { role: "patient", name: "Aarav Sharma", email: "aarav@example.com", doctorId: 1 };
let currentView = "doctors";
let apptFilterTab = "upcoming";
let activeVideoApptId = null;
let localMediaStream = null;
let callTimerInterval = null;
let callSeconds = 0;
let micMuted = false;
let camStopped = false;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : getDefaultState();
  } catch {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initials(name) {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("");
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function statusBadge(status) {
  const map = {
    Confirmed: "badge-success",
    Completed: "badge-success",
    Active: "badge-success",
    Available: "badge-success",
    Dispatched: "badge-success",
    "Available Now": "badge-success",
    Pending: "badge-warning",
    "In Progress": "badge-info",
    Preparing: "badge-warning",
    Today: "badge-info",
    Occupied: "badge-warning",
    Cleaning: "badge-info",
    "This Week": "badge-neutral",
    "On Leave": "badge-danger",
    Canceled: "badge-danger",
  };
  return `<span class="badge ${map[status] || "badge-neutral"}">${escapeHtml(status)}</span>`;
}

/* ================= AUTH & NAVIGATION ================= */
let selectedAuthRole = "patient";

document.querySelectorAll(".role-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".role-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedAuthRole = btn.dataset.role;
    document.getElementById("auth-name").placeholder =
      selectedAuthRole === "doctor" ? "e.g., Dr. Elena Rostova" : "e.g., Aarav Sharma";
  });
});

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("auth-name").value.trim();
  const email = document.getElementById("auth-email").value.trim();
  enterApp(selectedAuthRole, name, email);
});

document.getElementById("demo-patient-btn").addEventListener("click", () => {
  enterApp("patient", "Aarav Sharma", "aarav.sharma@example.com");
});

document.getElementById("demo-doctor-btn").addEventListener("click", () => {
  enterApp("doctor", "Dr. Elena Rostova", "elena.rostova@medicarehub.org");
});

function enterApp(role, name, email) {
  session = { role, name, email, doctorId: 1 };
  currentView = role === "doctor" ? "doctor-dashboard" : "doctors";
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  updateShellHeader();
  renderSidebar();
  renderView();
  showToast(`Signed in as ${name} (${role === "doctor" ? "Doctor" : "Patient"})`);
}

document.getElementById("switch-role-btn").addEventListener("click", () => {
  if (session.role === "patient") {
    enterApp("doctor", "Dr. Elena Rostova", "elena.rostova@medicarehub.org");
  } else {
    enterApp("patient", "Aarav Sharma", "aarav.sharma@example.com");
  }
});

document.getElementById("logout-btn").addEventListener("click", () => {
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("auth-screen").classList.remove("hidden");
});

const sidebarEl = document.getElementById("sidebar");
document.getElementById("menu-toggle-btn").addEventListener("click", () => sidebarEl.classList.add("open"));
document.getElementById("close-sidebar-btn").addEventListener("click", () => sidebarEl.classList.remove("open"));

function updateShellHeader() {
  document.getElementById("user-name").textContent = session.name;
  document.getElementById("user-role-label").textContent = session.role === "doctor" ? "Doctor" : "Patient";
  document.getElementById("user-avatar").textContent = initials(session.name);
  document.getElementById("sidebar-role-badge").textContent =
    session.role === "doctor" ? "Doctor Portal" : "Patient Portal";
  document.getElementById("switch-role-btn").textContent =
    session.role === "doctor" ? "Switch to Patient" : "Switch to Doctor";
}

function renderSidebar() {
  const navItems =
    session.role === "patient"
      ? [
          { id: "doctors", label: "Available Doctors" },
          { id: "patient-appointments", label: "My Appointments" },
          { id: "patient-records", label: "Records & Activities" },
        ]
      : [
          { id: "doctor-dashboard", label: "Appointments Queue" },
          { id: "doctor-availability", label: "My Availability" },
          { id: "staff-records", label: "Staff Records" },
          { id: "clinic-activities", label: "Clinic Activities" },
        ];

  const nav = document.getElementById("sidebar-nav");
  nav.innerHTML = navItems
    .map(
      (item) => `
      <button class="nav-item ${currentView === item.id ? "active" : ""}" data-view="${item.id}">
        ${item.label}
      </button>`
    )
    .join("");

  nav.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentView = btn.dataset.view;
      sidebarEl.classList.remove("open");
      renderSidebar();
      renderView();
    });
  });
}

function renderView() {
  const titles = {
    doctors: "Available Doctors",
    "patient-appointments": "My Appointments",
    "patient-records": "Health Records & Clinic Updates",
    "doctor-dashboard": "Doctor Dashboard & Appointments",
    "doctor-availability": "Doctor Availability & Slots",
    "staff-records": "Staff Records",
    "clinic-activities": "Clinic Activities & Operations",
  };
  document.getElementById("page-title").textContent = titles[currentView] || "MediCare Hub";

  const container = document.getElementById("main-content");
  if (currentView === "doctors") renderDoctorsDirectory(container);
  else if (currentView === "patient-appointments") renderPatientAppointments(container);
  else if (currentView === "patient-records") renderPatientRecords(container);
  else if (currentView === "doctor-dashboard") renderDoctorDashboard(container);
  else if (currentView === "doctor-availability") renderDoctorAvailability(container);
  else if (currentView === "staff-records") renderStaffRecords(container);
  else if (currentView === "clinic-activities") renderClinicActivities(container);
}

/* ================= PATIENT: DOCTORS DIRECTORY ================= */
function renderDoctorsDirectory(container) {
  const specialties = [...new Set(state.doctors.map((d) => d.specialty))];

  container.innerHTML = `
    <div class="toolbar">
      <div class="filters">
        <input type="search" id="doc-search" placeholder="Search doctor or specialty..." />
        <select id="doc-specialty">
          <option value="">All Specialties</option>
          ${specialties.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("")}
        </select>
        <select id="doc-availability">
          <option value="">Any Availability</option>
          <option value="Available Now">Available Now</option>
          <option value="Today">Today</option>
          <option value="This Week">This Week</option>
        </select>
      </div>
      <button class="btn btn-primary" id="quick-book-btn">+ Quick Book</button>
    </div>
    <div id="doctors-grid" class="card-grid"></div>
  `;

  const paintCards = () => {
    const q = document.getElementById("doc-search").value.toLowerCase();
    const spec = document.getElementById("doc-specialty").value;
    const avail = document.getElementById("doc-availability").value;

    const filtered = state.doctors.filter((d) => {
      const matchesQ = d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q);
      const matchesSpec = !spec || d.specialty === spec;
      const matchesAvail = !avail || d.availability === avail;
      return matchesQ && matchesSpec && matchesAvail;
    });

    const grid = document.getElementById("doctors-grid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><p class="muted">No doctors match your filters.</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (d) => `
        <article class="card doctor-card">
          <div class="doctor-head">
            <div class="doc-avatar" style="background:${d.color}">${initials(d.name)}</div>
            <div>
              <h3>${escapeHtml(d.name)}</h3>
              <div class="muted">${escapeHtml(d.specialty)} &bull; ${escapeHtml(d.qualification)}</div>
            </div>
          </div>
          <p class="muted">${escapeHtml(d.bio)}</p>
          <div>
            ${d.online ? statusBadge(d.availability) : statusBadge("On Leave")}
            <span class="badge badge-neutral">${d.experience} exp</span>
          </div>
          <div class="doctor-meta">
            <span>&#9733; ${d.rating}</span>
            <strong>&#8377;${d.fee} / consult</strong>
          </div>
          <button class="btn btn-primary btn-full book-doc-btn" data-id="${d.id}" ${
            !d.online || !d.slots.length ? "disabled" : ""
          }>
            ${d.online && d.slots.length ? "Book Appointment" : "Currently Unavailable"}
          </button>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".book-doc-btn").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(Number(btn.dataset.id)));
    });
  };

  document.getElementById("doc-search").addEventListener("input", paintCards);
  document.getElementById("doc-specialty").addEventListener("change", paintCards);
  document.getElementById("doc-availability").addEventListener("change", paintCards);
  document.getElementById("quick-book-btn").addEventListener("click", () => openBookingModal(state.doctors[0].id));
  paintCards();
}

/* ================= PATIENT: APPOINTMENTS ================= */
function renderPatientAppointments(container) {
  const mine = state.appointments.filter((a) => a.patientName === session.name);
  const filtered = mine.filter((a) => {
    if (apptFilterTab === "upcoming") return a.status === "Confirmed" || a.status === "Pending";
    if (apptFilterTab === "past") return a.status === "Completed";
    return a.status === "Canceled";
  });

  container.innerHTML = `
    <div class="toolbar">
      <div class="tabs">
        <button class="tab-btn ${apptFilterTab === "upcoming" ? "active" : ""}" data-tab="upcoming">Upcoming</button>
        <button class="tab-btn ${apptFilterTab === "past" ? "active" : ""}" data-tab="past">Past</button>
        <button class="tab-btn ${apptFilterTab === "canceled" ? "active" : ""}" data-tab="canceled">Canceled</button>
      </div>
      <button class="btn btn-primary" id="new-appt-btn">+ Book Appointment</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Date &amp; Time</th>
            <th>Visit Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${
            filtered.length
              ? filtered
                  .map(
                    (a) => `
                  <tr>
                    <td>
                      <strong>${escapeHtml(a.doctorName)}</strong>
                      <div class="muted">${escapeHtml(a.specialty)}</div>
                    </td>
                    <td>${escapeHtml(a.date)}<div class="muted">${escapeHtml(a.time)}</div></td>
                    <td>${a.type === "Video" ? '<span class="badge badge-info">Video Call</span>' : '<span class="badge badge-neutral">In-Person</span>'}</td>
                    <td>${statusBadge(a.status)}</td>
                    <td>
                      <div class="action-group">
                        ${
                          a.type === "Video" && (a.status === "Confirmed" || a.status === "Pending")
                            ? `<button class="btn btn-primary btn-sm join-call-btn" data-id="${a.id}">Join Call</button>`
                            : ""
                        }
                        ${
                          a.status === "Confirmed" || a.status === "Pending"
                            ? `<button class="btn btn-outline btn-sm reschedule-btn" data-id="${a.id}">Reschedule</button>
                               <button class="btn btn-ghost btn-sm cancel-appt-btn" data-id="${a.id}">Cancel</button>`
                            : `<span class="muted">—</span>`
                        }
                      </div>
                    </td>
                  </tr>`
                  )
                  .join("")
              : `<tr><td colspan="5" class="muted">No appointments in this category.</td></tr>`
          }
        </tbody>
      </table>
    </div>
  `;

  container.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      apptFilterTab = btn.dataset.tab;
      renderPatientAppointments(container);
    });
  });

  document.getElementById("new-appt-btn").addEventListener("click", () => openBookingModal(state.doctors[0].id));

  container.querySelectorAll(".join-call-btn").forEach((btn) => {
    btn.addEventListener("click", () => openVideoRoom(Number(btn.dataset.id)));
  });

  container.querySelectorAll(".reschedule-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const appt = state.appointments.find((a) => a.id === Number(btn.dataset.id));
      if (appt) openBookingModal(appt.doctorId, appt);
    });
  });

  container.querySelectorAll(".cancel-appt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const appt = state.appointments.find((a) => a.id === Number(btn.dataset.id));
      if (appt) {
        appt.status = "Canceled";
        saveState();
        showToast("Appointment canceled.");
        renderPatientAppointments(container);
      }
    });
  });
}

/* ================= PATIENT: RECORDS & ACTIVITIES ================= */
function renderPatientRecords(container) {
  const myRx = state.prescriptions.filter((p) => p.patientName === session.name);
  const myLabs = state.labs.filter((l) => l.patientName === session.name);

  container.innerHTML = `
    <div class="two-col">
      <div class="card">
        <h3>My Prescriptions</h3>
        <div class="stack-list">
          ${
            myRx.length
              ? myRx
                  .map(
                    (p) => `
                  <div class="list-item">
                    <div>
                      <strong>${escapeHtml(p.medication)}</strong>
                      <div class="muted">${escapeHtml(p.dosage)}</div>
                      <div class="muted">${escapeHtml(p.instructions)} &bull; ${escapeHtml(p.doctorName)} (${escapeHtml(p.date)})</div>
                    </div>
                    <span class="badge badge-success">Active</span>
                  </div>`
                  )
                  .join("")
              : `<p class="muted">No prescriptions issued yet.</p>`
          }
        </div>
      </div>

      <div class="card">
        <h3>Lab Test Updates</h3>
        <div class="stack-list">
          ${
            myLabs.length
              ? myLabs
                  .map(
                    (l) => `
                  <div class="list-item">
                    <div>
                      <strong>${escapeHtml(l.testName)}</strong>
                      <div class="muted">Ordered by ${escapeHtml(l.orderedBy)} &bull; ${escapeHtml(l.date)}</div>
                    </div>
                    ${statusBadge(l.status)}
                  </div>`
                  )
                  .join("")
              : `<p class="muted">No lab tests on file.</p>`
          }
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:1.25rem;">
      <h3>Clinic Announcements</h3>
      <div class="stack-list">
        ${state.announcements
          .map(
            (n) => `
          <div class="list-item">
            <div>
              <strong>${escapeHtml(n.title)}</strong>
              <div class="muted">${escapeHtml(n.message)}</div>
            </div>
            <span class="muted">${escapeHtml(n.date)}</span>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;
}

/* ================= DOCTOR: DASHBOARD & APPOINTMENTS ================= */
function renderDoctorDashboard(container) {
  const activeAppts = state.appointments.filter((a) => a.status !== "Canceled");
  const pendingVideo = activeAppts.filter((a) => a.type === "Video" && a.status !== "Completed").length;
  const completedCount = state.appointments.filter((a) => a.status === "Completed").length;
  const uniquePatients = new Set(state.appointments.map((a) => a.patientName)).size;

  container.innerHTML = `
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Active Appointments</div>
        <div class="kpi-value">${activeAppts.filter((a) => a.status !== "Completed").length}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Upcoming Video Calls</div>
        <div class="kpi-value">${pendingVideo}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Completed Visits</div>
        <div class="kpi-value">${completedCount}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Total Patients</div>
        <div class="kpi-value">${uniquePatients}</div>
      </div>
    </div>

    <div class="card">
      <div class="toolbar" style="margin-bottom:0.85rem;">
        <h3>Appointment Queue</h3>
        <span class="muted">Approve bookings, launch video calls, or issue e-prescriptions inside calls</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Schedule</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${state.appointments
              .map(
                (a) => `
              <tr>
                <td>
                  <strong>${escapeHtml(a.patientName)}</strong>
                  <div class="muted">${escapeHtml(a.notes || "General visit")}</div>
                </td>
                <td>${escapeHtml(a.doctorName)}</td>
                <td>${escapeHtml(a.date)}<div class="muted">${escapeHtml(a.time)}</div></td>
                <td>${a.type === "Video" ? '<span class="badge badge-info">Video</span>' : '<span class="badge badge-neutral">In-Person</span>'}</td>
                <td>${statusBadge(a.status)}</td>
                <td>
                  <div class="action-group">
                    ${
                      a.status === "Pending"
                        ? `<button class="btn btn-outline btn-sm approve-btn" data-id="${a.id}">Approve</button>`
                        : ""
                    }
                    ${
                      a.type === "Video" && (a.status === "Confirmed" || a.status === "Pending")
                        ? `<button class="btn btn-primary btn-sm doc-call-btn" data-id="${a.id}">Start Video</button>`
                        : ""
                    }
                    ${
                      a.status === "Confirmed" || a.status === "Pending"
                        ? `<button class="btn btn-ghost btn-sm complete-btn" data-id="${a.id}">Complete</button>`
                        : `<span class="muted">—</span>`
                    }
                  </div>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.querySelectorAll(".approve-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const a = state.appointments.find((x) => x.id === Number(btn.dataset.id));
      if (a) {
        a.status = "Confirmed";
        saveState();
        showToast(`Approved appointment for ${a.patientName}`);
        renderDoctorDashboard(container);
      }
    });
  });

  container.querySelectorAll(".complete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const a = state.appointments.find((x) => x.id === Number(btn.dataset.id));
      if (a) {
        a.status = "Completed";
        saveState();
        showToast(`Marked visit with ${a.patientName} as completed.`);
        renderDoctorDashboard(container);
      }
    });
  });

  container.querySelectorAll(".doc-call-btn").forEach((btn) => {
    btn.addEventListener("click", () => openVideoRoom(Number(btn.dataset.id)));
  });
}

/* ================= DOCTOR: AVAILABILITY ================= */
function renderDoctorAvailability(container) {
  const doc = state.doctors.find((d) => d.id === session.doctorId) || state.doctors[0];

  container.innerHTML = `
    <div class="card">
      <div class="toolbar">
        <div>
          <h3>${escapeHtml(doc.name)} — Consultation Availability</h3>
          <p class="muted">Changes immediately reflect in the Patient booking directory.</p>
        </div>
        <button id="toggle-online-btn" class="btn ${doc.online ? "btn-primary" : "btn-outline"}">
          ${doc.online ? "Online & Accepting Bookings" : "Currently Offline"}
        </button>
      </div>

      <label style="max-width:260px;">
        Availability Label
        <select id="avail-status-select">
          <option value="Available Now" ${doc.availability === "Available Now" ? "selected" : ""}>Available Now</option>
          <option value="Today" ${doc.availability === "Today" ? "selected" : ""}>Today</option>
          <option value="This Week" ${doc.availability === "This Week" ? "selected" : ""}>This Week</option>
        </select>
      </label>

      <h4 style="margin-top:1.35rem;">Open Time Slots (click to toggle)</h4>
      <div class="slot-grid">
        ${ALL_TIME_SLOTS.map(
          (slot) => `
          <button type="button" class="slot-chip ${doc.slots.includes(slot) ? "active" : ""}" data-slot="${slot}">
            ${slot}
          </button>`
        ).join("")}
      </div>
    </div>
  `;

  document.getElementById("toggle-online-btn").addEventListener("click", () => {
    doc.online = !doc.online;
    saveState();
    showToast(doc.online ? "You are now online for bookings." : "You are now set to offline.");
    renderDoctorAvailability(container);
  });

  document.getElementById("avail-status-select").addEventListener("change", (e) => {
    doc.availability = e.target.value;
    saveState();
    showToast(`Availability updated to "${doc.availability}"`);
  });

  container.querySelectorAll(".slot-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slot = btn.dataset.slot;
      if (doc.slots.includes(slot)) {
        doc.slots = doc.slots.filter((s) => s !== slot);
      } else {
        doc.slots.push(slot);
      }
      saveState();
      renderDoctorAvailability(container);
      showToast("Updated open consultation slots.");
    });
  });
}

/* ================= DOCTOR: STAFF RECORDS (CRUD) ================= */
function renderStaffRecords(container) {
  container.innerHTML = `
    <div class="toolbar">
      <div class="filters">
        <input type="search" id="staff-search" placeholder="Search staff by name, role, or department..." />
        <select id="staff-status-filter">
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
        </select>
      </div>
      <button class="btn btn-primary" id="add-staff-btn">+ Add Staff Member</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Staff Member</th>
            <th>Role &amp; Dept</th>
            <th>Shift</th>
            <th>Contact</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="staff-tbody"></tbody>
      </table>
    </div>
  `;

  const paintStaff = () => {
    const q = document.getElementById("staff-search").value.toLowerCase();
    const st = document.getElementById("staff-status-filter").value;

    const list = state.staff.filter((s) => {
      const matchQ =
        s.name.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q);
      const matchS = !st || s.status === st;
      return matchQ && matchS;
    });

    const tbody = document.getElementById("staff-tbody");
    tbody.innerHTML = list.length
      ? list
          .map(
            (s) => `
          <tr>
            <td><strong>${escapeHtml(s.name)}</strong></td>
            <td>${escapeHtml(s.role)}<div class="muted">${escapeHtml(s.department)}</div></td>
            <td>${escapeHtml(s.shift)}</td>
            <td>${escapeHtml(s.phone)}<div class="muted">${escapeHtml(s.email)}</div></td>
            <td>${statusBadge(s.status)}</td>
            <td>
              <div class="action-group">
                <button class="btn btn-outline btn-sm edit-staff-btn" data-id="${s.id}">Edit</button>
                <button class="btn btn-ghost btn-sm toggle-staff-btn" data-id="${s.id}">Toggle</button>
                <button class="btn btn-ghost btn-sm delete-staff-btn" data-id="${s.id}">Delete</button>
              </div>
            </td>
          </tr>`
          )
          .join("")
      : `<tr><td colspan="6" class="muted">No staff records found.</td></tr>`;

    tbody.querySelectorAll(".edit-staff-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const member = state.staff.find((s) => s.id === Number(btn.dataset.id));
        if (member) openStaffModal(member);
      });
    });

    tbody.querySelectorAll(".toggle-staff-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const member = state.staff.find((s) => s.id === Number(btn.dataset.id));
        if (member) {
          member.status = member.status === "Active" ? "On Leave" : "Active";
          saveState();
          paintStaff();
          showToast(`${member.name} is now ${member.status}.`);
        }
      });
    });

    tbody.querySelectorAll(".delete-staff-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.staff = state.staff.filter((s) => s.id !== Number(btn.dataset.id));
        saveState();
        paintStaff();
        showToast("Staff record removed.");
      });
    });
  };

  document.getElementById("staff-search").addEventListener("input", paintStaff);
  document.getElementById("staff-status-filter").addEventListener("change", paintStaff);
  document.getElementById("add-staff-btn").addEventListener("click", () => openStaffModal());
  paintStaff();
}

/* ================= DOCTOR: CLINIC ACTIVITIES ================= */
function renderClinicActivities(container) {
  container.innerHTML = `
    <div class="two-col">
      <div class="card">
        <h3>Lab Test Orders</h3>
        <div class="stack-list">
          ${state.labs
            .map(
              (l) => `
            <div class="list-item">
              <div>
                <strong>${escapeHtml(l.testName)}</strong>
                <div class="muted">${escapeHtml(l.patientName)} &bull; ${escapeHtml(l.date)}</div>
              </div>
              <div class="action-group">
                ${statusBadge(l.status)}
                <button class="btn btn-outline btn-sm cycle-lab-btn" data-id="${l.id}">Next Stage</button>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <h3>Pharmacy Dispatch</h3>
        <div class="stack-list">
          ${state.pharmacy
            .map(
              (p) => `
            <div class="list-item">
              <div>
                <strong>${escapeHtml(p.medication)}</strong>
                <div class="muted">Patient: ${escapeHtml(p.patientName)}</div>
              </div>
              <div class="action-group">
                ${statusBadge(p.status)}
                <button class="btn btn-outline btn-sm cycle-pharma-btn" data-id="${p.id}">Update</button>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>

    <div class="two-col" style="margin-top:1.25rem;">
      <div class="card">
        <h3>Room &amp; Resource Status</h3>
        <div class="stack-list">
          ${state.rooms
            .map(
              (r) => `
            <div class="list-item">
              <div>
                <strong>${escapeHtml(r.name)}</strong>
                <div class="muted">${escapeHtml(r.type)}</div>
              </div>
              <div class="action-group">
                ${statusBadge(r.status)}
                <button class="btn btn-outline btn-sm cycle-room-btn" data-id="${r.id}">Cycle</button>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <h3>Post Clinic Announcement</h3>
        <form id="announce-form" class="auth-form" style="margin-top:0.75rem;">
          <input type="text" id="ann-title" placeholder="Announcement title" required />
          <textarea id="ann-msg" rows="2" placeholder="Message visible to all patients..." required></textarea>
          <button type="submit" class="btn btn-primary btn-sm">Publish Notice</button>
        </form>
        <div class="stack-list">
          ${state.announcements
            .map(
              (n) => `
            <div class="list-item">
              <div>
                <strong>${escapeHtml(n.title)}</strong>
                <div class="muted">${escapeHtml(n.message)}</div>
              </div>
              <span class="muted">${escapeHtml(n.date)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  const cycle = (arr, val) => arr[(arr.indexOf(val) + 1) % arr.length];

  container.querySelectorAll(".cycle-lab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lab = state.labs.find((l) => l.id === Number(btn.dataset.id));
      lab.status = cycle(["Pending", "In Progress", "Completed"], lab.status);
      saveState();
      renderClinicActivities(container);
    });
  });

  container.querySelectorAll(".cycle-pharma-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.pharmacy.find((p) => p.id === Number(btn.dataset.id));
      item.status = cycle(["Preparing", "Ready", "Dispatched"], item.status);
      saveState();
      renderClinicActivities(container);
    });
  });

  container.querySelectorAll(".cycle-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = state.rooms.find((r) => r.id === Number(btn.dataset.id));
      room.status = cycle(["Available", "Occupied", "Cleaning"], room.status);
      saveState();
      renderClinicActivities(container);
    });
  });

  document.getElementById("announce-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("ann-title").value.trim();
    const message = document.getElementById("ann-msg").value.trim();
    state.announcements.unshift({
      id: Date.now(),
      title,
      message,
      date: new Date().toISOString().slice(0, 10),
    });
    saveState();
    showToast("Announcement published to Patient Portal.");
    renderClinicActivities(container);
  });
}

/* ================= BOOKING MODAL ================= */
function openBookingModal(doctorId, existingAppt = null) {
  const modal = document.getElementById("booking-modal");
  const docSelect = document.getElementById("booking-doctor");
  const timeSelect = document.getElementById("booking-time");

  document.getElementById("booking-modal-title").textContent = existingAppt
    ? "Reschedule Appointment"
    : "Book Appointment";
  document.getElementById("booking-edit-id").value = existingAppt ? existingAppt.id : "";

  docSelect.innerHTML = state.doctors
    .map((d) => `<option value="${d.id}">${escapeHtml(d.name)} (${escapeHtml(d.specialty)})</option>`)
    .join("");
  docSelect.value = String(doctorId);

  const populateSlots = () => {
    const selectedDoc = state.doctors.find((d) => d.id === Number(docSelect.value));
    const slots = selectedDoc && selectedDoc.slots.length ? selectedDoc.slots : ALL_TIME_SLOTS;
    timeSelect.innerHTML = slots.map((s) => `<option value="${s}">${s}</option>`).join("");
  };

  docSelect.onchange = populateSlots;
  populateSlots();

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  document.getElementById("booking-date").value = existingAppt ? existingAppt.date : tomorrow;
  if (existingAppt) timeSelect.value = existingAppt.time;
  document.getElementById("booking-type").value = existingAppt ? existingAppt.type : "Video";
  document.getElementById("booking-notes").value = existingAppt ? existingAppt.notes : "";

  modal.classList.remove("hidden");
}

document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = Number(document.getElementById("booking-edit-id").value);
  const doctorId = Number(document.getElementById("booking-doctor").value);
  const doc = state.doctors.find((d) => d.id === doctorId);
  const date = document.getElementById("booking-date").value;
  const time = document.getElementById("booking-time").value;
  const type = document.getElementById("booking-type").value;
  const notes = document.getElementById("booking-notes").value.trim();

  if (editId) {
    const appt = state.appointments.find((a) => a.id === editId);
    if (appt) {
      Object.assign(appt, { doctorId, doctorName: doc.name, specialty: doc.specialty, date, time, type, notes });
    }
    showToast("Appointment rescheduled.");
  } else {
    state.appointments.unshift({
      id: Date.now(),
      patientName: session.name,
      doctorId,
      doctorName: doc.name,
      specialty: doc.specialty,
      date,
      time,
      type,
      status: "Pending",
      notes,
      chat: [],
    });
    showToast(`Booked ${type} visit with ${doc.name}.`);
  }

  saveState();
  closeModal("booking-modal");
  renderView();
});

/* ================= STAFF MODAL ================= */
function openStaffModal(member = null) {
  document.getElementById("staff-modal-title").textContent = member ? "Edit Staff Record" : "Add Staff Member";
  document.getElementById("staff-edit-id").value = member ? member.id : "";
  document.getElementById("staff-name").value = member ? member.name : "";
  document.getElementById("staff-role").value = member ? member.role : "Registered Nurse";
  document.getElementById("staff-dept").value = member ? member.department : "";
  document.getElementById("staff-shift").value = member ? member.shift : "Day (09:00 - 17:00)";
  document.getElementById("staff-status").value = member ? member.status : "Active";
  document.getElementById("staff-phone").value = member ? member.phone : "";
  document.getElementById("staff-email").value = member ? member.email : "";
  document.getElementById("staff-modal").classList.remove("hidden");
}

document.getElementById("staff-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = Number(document.getElementById("staff-edit-id").value);
  const record = {
    id: editId || Date.now(),
    name: document.getElementById("staff-name").value.trim(),
    role: document.getElementById("staff-role").value,
    department: document.getElementById("staff-dept").value.trim(),
    shift: document.getElementById("staff-shift").value,
    status: document.getElementById("staff-status").value,
    phone: document.getElementById("staff-phone").value.trim(),
    email: document.getElementById("staff-email").value.trim(),
  };

  if (editId) {
    const idx = state.staff.findIndex((s) => s.id === editId);
    if (idx !== -1) state.staff[idx] = record;
    showToast("Staff record updated.");
  } else {
    state.staff.unshift(record);
    showToast("New staff member added.");
  }

  saveState();
  closeModal("staff-modal");
  renderView();
});

/* ================= VIDEO CONSULTATION ROOM ================= */
async function openVideoRoom(apptId) {
  const appt = state.appointments.find((a) => a.id === apptId);
  if (!appt) return;
  activeVideoApptId = apptId;

  const peerName = session.role === "doctor" ? appt.patientName : appt.doctorName;
  document.getElementById("video-room-title").textContent = `Video Consultation — ${peerName}`;
  document.getElementById("video-room-subtitle").textContent = `${appt.specialty} • ${appt.date} at ${appt.time}`;
  document.getElementById("remote-name").textContent = peerName;
  document.getElementById("remote-avatar").textContent = initials(peerName);

  const rxPanel = document.getElementById("doctor-rx-panel");
  rxPanel.classList.toggle("hidden", session.role !== "doctor");

  renderVideoChat(appt);
  document.getElementById("video-modal").classList.remove("hidden");

  // Start call timer
  callSeconds = 0;
  updateTimerDisplay();
  clearInterval(callTimerInterval);
  callTimerInterval = setInterval(() => {
    callSeconds += 1;
    updateTimerDisplay();
  }, 1000);

  // Start browser webcam preview
  micMuted = false;
  camStopped = false;
  updateMediaButtons();

  const videoEl = document.getElementById("local-video");
  const fallbackEl = document.getElementById("camera-fallback");
  try {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      localMediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      videoEl.srcObject = localMediaStream;
      fallbackEl.classList.add("hidden");
    } else {
      throw new Error("Media API unavailable");
    }
  } catch {
    fallbackEl.textContent = "Simulated Preview (Camera permission unavailable)";
    fallbackEl.classList.remove("hidden");
  }
}

function updateTimerDisplay() {
  const mins = String(Math.floor(callSeconds / 60)).padStart(2, "0");
  const secs = String(callSeconds % 60).padStart(2, "0");
  document.getElementById("call-timer").textContent = `${mins}:${secs}`;
}

function updateMediaButtons() {
  const micBtn = document.getElementById("toggle-mic-btn");
  const camBtn = document.getElementById("toggle-cam-btn");
  micBtn.textContent = micMuted ? "Unmute Mic" : "Mute Mic";
  micBtn.classList.toggle("off", micMuted);
  camBtn.textContent = camStopped ? "Start Video" : "Stop Video";
  camBtn.classList.toggle("off", camStopped);
}

document.getElementById("toggle-mic-btn").addEventListener("click", () => {
  micMuted = !micMuted;
  if (localMediaStream) {
    localMediaStream.getAudioTracks().forEach((t) => (t.enabled = !micMuted));
  }
  updateMediaButtons();
});

document.getElementById("toggle-cam-btn").addEventListener("click", () => {
  camStopped = !camStopped;
  if (localMediaStream) {
    localMediaStream.getVideoTracks().forEach((t) => (t.enabled = !camStopped));
  }
  document.getElementById("camera-fallback").classList.toggle("hidden", !camStopped && Boolean(localMediaStream));
  updateMediaButtons();
});

document.getElementById("toggle-screen-btn").addEventListener("click", () => {
  showToast("Screen share mode toggled for session.");
});

document.getElementById("end-call-btn").addEventListener("click", closeVideoRoom);

function closeVideoRoom() {
  clearInterval(callTimerInterval);
  if (localMediaStream) {
    localMediaStream.getTracks().forEach((t) => t.stop());
    localMediaStream = null;
  }
  document.getElementById("local-video").srcObject = null;
  activeVideoApptId = null;
  closeModal("video-modal");
  showToast("Video consultation ended.");
}

function renderVideoChat(appt) {
  const box = document.getElementById("video-chat-messages");
  box.innerHTML = appt.chat.length
    ? appt.chat
        .map(
          (m) => `
        <div class="chat-bubble">
          <strong>${escapeHtml(m.sender)} &bull; ${escapeHtml(m.time)}</strong>
          <div>${escapeHtml(m.text)}</div>
        </div>`
        )
        .join("")
    : `<p class="muted">No messages yet. Say hello to start.</p>`;
  box.scrollTop = box.scrollHeight;
}

document.getElementById("video-chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("video-chat-input");
  const text = input.value.trim();
  const appt = state.appointments.find((a) => a.id === activeVideoApptId);
  if (!text || !appt) return;

  appt.chat.push({
    sender: session.name,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });
  saveState();
  input.value = "";
  renderVideoChat(appt);
});

document.getElementById("rx-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const appt = state.appointments.find((a) => a.id === activeVideoApptId);
  if (!appt) return;

  const medication = document.getElementById("rx-med").value.trim();
  const dosage = document.getElementById("rx-dosage").value.trim();
  const instructions = document.getElementById("rx-instructions").value.trim();

  state.prescriptions.unshift({
    id: Date.now(),
    patientName: appt.patientName,
    doctorName: session.name,
    date: new Date().toISOString().slice(0, 10),
    medication,
    dosage,
    instructions: instructions || "Follow as directed.",
  });
  state.pharmacy.unshift({
    id: Date.now() + 1,
    patientName: appt.patientName,
    medication,
    status: "Preparing",
  });

  saveState();
  e.target.reset();
  showToast(`e-Prescription sent to ${appt.patientName}'s records.`);
});

/* ================= MODAL HELPERS ================= */
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.dataset.closeModal));
});