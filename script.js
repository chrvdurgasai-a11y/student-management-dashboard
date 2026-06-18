/* ==========================================================================
   STUDENT MANAGEMENT DASHBOARD - JAVASCRIPT
   Features: Stateful CRUD, Search, Filters, Stats Engine, UI Interactions, Theme Config
   ========================================================================== */

// 1. Initial Mock Database
const INITIAL_STUDENTS = [
  { id: "STU2026001", name: "Alexander Mercer", email: "alexander.mercer@aegis.edu", course: "Computer Science", status: "active", enrollDate: "2026-01-15" },
  { id: "STU2026002", name: "Evelyn Thorne", email: "evelyn.thorne@aegis.edu", course: "Data Science", status: "active", enrollDate: "2026-02-10" },
  { id: "STU2026003", name: "Liam Vance", email: "liam.vance@aegis.edu", course: "Cyber Security", status: "suspended", enrollDate: "2025-10-05" },
  { id: "STU2026004", name: "Sophia Sterling", email: "sophia.sterling@aegis.edu", course: "Software Engineering", status: "graduated", enrollDate: "2024-06-20" },
  { id: "STU2026005", name: "Gabriel Novak", email: "gabriel.novak@aegis.edu", course: "AI & Robotics", status: "active", enrollDate: "2026-03-01" },
  { id: "STU2026006", name: "Chloe Sterling", email: "chloe.sterling@aegis.edu", course: "Data Science", status: "inactive", enrollDate: "2025-11-12" },
  { id: "STU2026007", name: "Marcus Vance", email: "marcus.vance@aegis.edu", course: "Computer Science", status: "active", enrollDate: "2026-04-18" },
  { id: "STU2026008", name: "Isabella Vance", email: "isabella.vance@aegis.edu", course: "Software Engineering", status: "active", enrollDate: "2026-05-02" }
];

const COURSE_DATA = [
  { code: "CS-101", name: "Computer Science", desc: "Foundations of computation, software systems architecture, algorithms and object-oriented paradigms.", duration: "4 Years", level: "Undergraduate" },
  { code: "DS-202", name: "Data Science", desc: "Statistical learning models, big data processing pipelines, data visualization and advanced analytics.", duration: "3 Years", level: "Undergraduate" },
  { code: "CY-303", name: "Cyber Security", desc: "Penetration testing protocols, structural network defense, cryptography principles, and digital forensics.", duration: "4 Years", level: "Undergraduate" },
  { code: "SE-404", name: "Software Engineering", desc: "Enterprise application engineering patterns, Agile methodology workflows, CI/CD, and clean code principles.", duration: "4 Years", level: "Undergraduate" },
  { code: "AR-505", name: "AI & Robotics", desc: "Machine intelligence neural networking models, autonomous computer vision systems, and robotic systems kinematics.", duration: "2 Years", level: "Postgraduate" }
];

const DEPARTMENTS = [
  { name: "Computing & Software", head: "Dr. Catherine Haldane", code: "CS" },
  { name: "Information Systems", head: "Prof. Arthur Vance", code: "IS" },
  { name: "AI Research Lab", head: "Dr. Nicholas Sterling", code: "AI" }
];

// Avatar Colors for Initial Badges
const AVATAR_COLORS = [
  "linear-gradient(135deg, #4f46e5, #818cf8)",
  "linear-gradient(135deg, #0891b2, #22d3ee)",
  "linear-gradient(135deg, #059669, #34d399)",
  "linear-gradient(135deg, #d97706, #fbbf24)",
  "linear-gradient(135deg, #dc2626, #f87171)",
  "linear-gradient(135deg, #7c3aed, #a78bfa)",
  "linear-gradient(135deg, #db2777, #f472b6)"
];

// 2. State Controller
const State = {
  students: [],
  activityLog: [],
  filters: {
    search: "",
    course: "all",
    status: "all"
  },
  pagination: {
    currentPage: 1,
    itemsPerPage: 5
  },
  settings: {
    schoolName: "Aegis Academy of Technology",
    theme: "indigo-cyan",
    itemsPerPage: 5
  }
};

// 3. Select DOM Elements
const DOM = {
  sidebar: document.getElementById("app-sidebar"),
  sidebarToggle: document.getElementById("sidebar-toggle"),
  toggleIcon: document.getElementById("toggle-icon"),
  menuItems: document.querySelectorAll(".menu-item"),
  
  // Header
  pageTitle: document.getElementById("page-title"),
  pageSubtitle: document.getElementById("page-subtitle"),
  tableSearch: document.getElementById("table-search"),
  globalSearchWrapper: document.getElementById("global-search-wrapper"),
  notifBtn: document.getElementById("notif-btn"),
  profileDropdownBtn: document.getElementById("profile-dropdown-btn"),
  
  // Tabs/Panels
  panels: document.querySelectorAll(".tab-panel"),
  
  // Dashboard Panel
  statTotalStudents: document.getElementById("stat-total-students"),
  statActiveCourses: document.getElementById("stat-active-courses"),
  statGradRate: document.getElementById("stat-grad-rate"),
  activityLogContainer: document.getElementById("activity-log-container"),
  clearActivityLog: document.getElementById("clear-activity-log"),
  
  // Students Panel
  filterCourse: document.getElementById("filter-course"),
  filterStatus: document.getElementById("filter-status"),
  openAddModalBtn: document.getElementById("open-add-modal-btn"),
  studentTableBody: document.getElementById("student-table-body"),
  tableEmptyState: document.getElementById("table-empty-state"),
  paginationInfoText: document.getElementById("pagination-info-text"),
  prevPageBtn: document.getElementById("prev-page-btn"),
  nextPageBtn: document.getElementById("next-page-btn"),
  
  // Courses Panel
  coursesContainer: document.getElementById("courses-container"),
  
  // Reports Panel
  reportActivePct: document.getElementById("report-active-pct"),
  reportActiveBar: document.getElementById("report-active-bar"),
  reportGraduatedPct: document.getElementById("report-graduated-pct"),
  reportGraduatedBar: document.getElementById("report-graduated-bar"),
  reportInactivePct: document.getElementById("report-inactive-pct"),
  reportInactiveBar: document.getElementById("report-inactive-bar"),
  reportSuspendedPct: document.getElementById("report-suspended-pct"),
  reportSuspendedBar: document.getElementById("report-suspended-bar"),
  departmentListBody: document.getElementById("department-list-body"),
  
  // Settings Panel
  settingSchoolName: document.getElementById("setting-school-name"),
  settingItemsPerPage: document.getElementById("setting-items-per-page"),
  settingAccentTheme: document.getElementById("setting-accent-theme"),
  btnResetDb: document.getElementById("btn-reset-db"),
  
  // Modal dialog elements
  studentModal: document.getElementById("student-modal"),
  modalTitleText: document.getElementById("modal-title-text"),
  studentForm: document.getElementById("student-form"),
  studentIdField: document.getElementById("student-id-field"),
  studentNameInput: document.getElementById("student-name-input"),
  studentEmailInput: document.getElementById("student-email-input"),
  studentCourseInput: document.getElementById("student-course-input"),
  studentStatusInput: document.getElementById("student-status-input"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  cancelModalBtn: document.getElementById("cancel-modal-btn"),
  
  // Toast container
  toastRoot: document.getElementById("toast-root")
};

// 4. Initialization & State Persistence
function init() {
  loadState();
  setupEventListeners();
  renderAll();
  
  // Quick notification check
  DOM.notifBtn.addEventListener("click", () => {
    showToast("System diagnostic completed. All systems operational.", "success");
    const badge = DOM.notifBtn.querySelector(".notification-badge");
    if (badge) badge.style.display = "none";
  });
  
  // Settings initializations
  applyTheme(State.settings.theme);
  applySchoolName(State.settings.schoolName);
  
  // Animate the chart bars on dashboard load
  setTimeout(animateDashboardCharts, 300);
}

// Load configurations and students from LocalStorage
function loadState() {
  // Load settings
  const localSettings = localStorage.getItem("aegis_settings");
  if (localSettings) {
    State.settings = JSON.parse(localSettings);
    // Populate form fields with saved values
    DOM.settingSchoolName.value = State.settings.schoolName;
    DOM.settingItemsPerPage.value = State.settings.itemsPerPage;
    DOM.settingAccentTheme.value = State.settings.theme;
  }
  
  State.pagination.itemsPerPage = parseInt(State.settings.itemsPerPage);
  
  // Load student database
  const localStudents = localStorage.getItem("aegis_students");
  if (localStudents) {
    State.students = JSON.parse(localStudents);
  } else {
    State.students = [...INITIAL_STUDENTS];
    saveStudentsToLocalStorage();
  }
  
  // Load activity log
  const localLog = localStorage.getItem("aegis_activity_log");
  if (localLog) {
    State.activityLog = JSON.parse(localLog);
  } else {
    State.activityLog = [
      { text: "System database initialized with mock registry data.", time: new Date().toLocaleTimeString() }
    ];
    saveActivityLogToLocalStorage();
  }
}

function saveStudentsToLocalStorage() {
  localStorage.setItem("aegis_students", JSON.stringify(State.students));
}

function saveActivityLogToLocalStorage() {
  localStorage.setItem("aegis_activity_log", JSON.stringify(State.activityLog));
}

function saveSettingsToLocalStorage() {
  localStorage.setItem("aegis_settings", JSON.stringify(State.settings));
}

// 5. Toast Notification System
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${type === "success" ? "💡" : "⚠️"}</span>
    <span class="toast-message">${message}</span>
  `;
  DOM.toastRoot.appendChild(toast);
  
  // Remove toast after 3.5s
  setTimeout(() => {
    toast.style.animation = "slideInToast 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) reverse forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// 6. UI Render Functions
function renderAll() {
  renderDashboard();
  renderStudents();
  renderCourses();
  renderReports();
}

// Render Dashboard View stats and activities
function renderDashboard() {
  // Update stats counters
  DOM.statTotalStudents.textContent = State.students.length;
  
  // Compute active courses (with at least 1 student)
  const activeCourses = [...new Set(State.students.map(s => s.course))];
  DOM.statActiveCourses.textContent = activeCourses.length;
  
  // Compute graduation rate (graduated / total)
  const total = State.students.length;
  if (total > 0) {
    const graduated = State.students.filter(s => s.status === "graduated").length;
    const rate = ((graduated / total) * 100).toFixed(1);
    DOM.statGradRate.textContent = `${rate}%`;
  } else {
    DOM.statGradRate.textContent = "0.0%";
  }

  // Render recent activity feeds
  renderActivityLog();
}

function renderActivityLog() {
  if (State.activityLog.length === 0) {
    DOM.activityLogContainer.innerHTML = `
      <div class="empty-state" style="padding: 24px 0;">
        <span class="empty-state-icon" style="font-size: 1.8rem;">🔔</span>
        <p class="empty-state-title" style="font-size: 0.95rem;">No recent activities</p>
        <p class="empty-state-desc" style="font-size: 0.78rem;">Actions like adding, editing, or deleting students will log here.</p>
      </div>
    `;
    return;
  }

  DOM.activityLogContainer.innerHTML = State.activityLog.slice(-5).reverse().map(log => {
    let typeClass = "edit";
    let icon = "⚙️";
    if (log.text.includes("Added") || log.text.includes("initialized")) {
      typeClass = "add";
      icon = "➕";
    } else if (log.text.includes("Deleted") || log.text.includes("cleared")) {
      typeClass = "delete";
      icon = "🗑️";
    }
    
    return `
      <div class="activity-item ${typeClass}">
        <div class="activity-icon-badge">${icon}</div>
        <div class="activity-details">
          <span class="activity-text">${log.text}</span>
          <span class="activity-time">${log.time}</span>
        </div>
      </div>
    `;
  }).join("");
}

function logActivity(text) {
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  State.activityLog.push({ text, time: timestamp });
  saveActivityLogToLocalStorage();
  renderActivityLog();
}

function animateDashboardCharts() {
  const bars = document.querySelectorAll(".chart-bar-fill");
  bars.forEach(bar => {
    const origHeight = bar.style.height;
    bar.style.height = "0px";
    setTimeout(() => {
      bar.style.height = origHeight;
    }, 100);
  });
}

// Render Students view table with pagination and filters
function renderStudents() {
  // Apply Search
  let filtered = State.students.filter(student => {
    const q = State.filters.search.toLowerCase().trim();
    if (!q) return true;
    return (
      student.name.toLowerCase().includes(q) ||
      student.id.toLowerCase().includes(q) ||
      student.email.toLowerCase().includes(q)
    );
  });
  
  // Apply Course Filter
  if (State.filters.course !== "all") {
    filtered = filtered.filter(s => s.course === State.filters.course);
  }
  
  // Apply Status Filter
  if (State.filters.status !== "all") {
    filtered = filtered.filter(s => s.status === State.filters.status);
  }
  
  // Pagination details
  const itemsPerPage = State.pagination.itemsPerPage;
  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  // Cap pagination range
  if (State.pagination.currentPage > totalPages) {
    State.pagination.currentPage = totalPages;
  }
  if (State.pagination.currentPage < 1) {
    State.pagination.currentPage = 1;
  }
  
  const startIdx = (State.pagination.currentPage - 1) * itemsPerPage;
  const endIdx = Math.min(startIdx + itemsPerPage, totalItems);
  const paginated = filtered.slice(startIdx, endIdx);
  
  // Render pagination texts
  if (totalItems === 0) {
    DOM.paginationInfoText.textContent = `Showing 0 to 0 of 0 entries`;
  } else {
    DOM.paginationInfoText.textContent = `Showing ${startIdx + 1} to ${endIdx} of ${totalItems} entries`;
  }
  
  DOM.prevPageBtn.disabled = State.pagination.currentPage === 1;
  DOM.nextPageBtn.disabled = State.pagination.currentPage === totalPages;
  
  // Render table content
  if (paginated.length === 0) {
    DOM.studentTableBody.innerHTML = "";
    DOM.tableEmptyState.style.display = "flex";
  } else {
    DOM.tableEmptyState.style.display = "none";
    DOM.studentTableBody.innerHTML = paginated.map(student => {
      // Create random initials background based on name
      const initials = student.name.split(" ").map(n => n[0]).join("").slice(0, 2);
      const colorIdx = (student.name.charCodeAt(0) + student.name.charCodeAt(student.name.length - 1)) % AVATAR_COLORS.length;
      const avatarStyle = `background: ${AVATAR_COLORS[colorIdx]}`;
      
      return `
        <tr>
          <td><strong style="color: var(--color-accent); font-family: monospace;">${student.id}</strong></td>
          <td>
            <div class="student-cell">
              <div class="student-avatar" style="${avatarStyle}">${initials}</div>
              <div class="student-name-info">
                <span class="student-name-text">${student.name}</span>
                <span class="student-id-text">Enrolled: ${student.enrollDate}</span>
              </div>
            </div>
          </td>
          <td>${student.course}</td>
          <td><span style="color: var(--text-secondary);">${student.email}</span></td>
          <td>
            <span class="status-badge ${student.status}">${student.status}</span>
          </td>
          <td>
            <div class="table-actions">
              <button class="btn-edit-link" onclick="handleEditStudent('${student.id}')" title="Edit Student">
                <!-- Edit SVG Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>
              </button>
              <button class="btn-danger-link" onclick="handleDeleteStudent('${student.id}')" title="Delete Student">
                <!-- Trash SVG Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }
}

// Render Courses list as responsive card grids
function renderCourses() {
  DOM.coursesContainer.innerHTML = COURSE_DATA.map(course => {
    // Count enrolled students
    const count = State.students.filter(s => s.course === course.name).length;
    
    return `
      <div class="glass-panel course-card">
        <div>
          <div class="course-card-header">
            <span class="course-code">${course.code}</span>
            <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 600;">${course.level}</span>
          </div>
          <h4 class="course-name">${course.name}</h4>
          <p class="course-desc">${course.desc}</p>
        </div>
        
        <div class="course-stats">
          <div class="course-stat-item">
            <!-- Graduation Cap SVG -->
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
            <span><strong>${count}</strong> Enrolled</span>
          </div>
          <div class="course-stat-item">
            <!-- Clock SVG -->
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <span>${course.duration}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Render Reports Tab charts and departments
function renderReports() {
  const total = State.students.length;
  if (total === 0) {
    DOM.reportActivePct.textContent = "0%";
    DOM.reportActiveBar.style.width = "0%";
    DOM.reportGraduatedPct.textContent = "0%";
    DOM.reportGraduatedBar.style.width = "0%";
    DOM.reportInactivePct.textContent = "0%";
    DOM.reportInactiveBar.style.width = "0%";
    DOM.reportSuspendedPct.textContent = "0%";
    DOM.reportSuspendedBar.style.width = "0%";
    return;
  }
  
  // Calculate status statistics
  const activeCount = State.students.filter(s => s.status === "active").length;
  const graduatedCount = State.students.filter(s => s.status === "graduated").length;
  const inactiveCount = State.students.filter(s => s.status === "inactive").length;
  const suspendedCount = State.students.filter(s => s.status === "suspended").length;
  
  const activePct = Math.round((activeCount / total) * 100);
  const graduatedPct = Math.round((graduatedCount / total) * 100);
  const inactivePct = Math.round((inactiveCount / total) * 100);
  const suspendedPct = Math.round((suspendedCount / total) * 100);
  
  DOM.reportActivePct.textContent = `${activePct}% (${activeCount})`;
  DOM.reportActiveBar.style.width = `${activePct}%`;
  
  DOM.reportGraduatedPct.textContent = `${graduatedPct}% (${graduatedCount})`;
  DOM.reportGraduatedBar.style.width = `${graduatedPct}%`;
  
  DOM.reportInactivePct.textContent = `${inactivePct}% (${inactiveCount})`;
  DOM.reportInactiveBar.style.width = `${inactivePct}%`;
  
  DOM.reportSuspendedPct.textContent = `${suspendedPct}% (${suspendedCount})`;
  DOM.reportSuspendedBar.style.width = `${suspendedPct}%`;
  
  // Render Departments Load Table
  DOM.departmentListBody.innerHTML = DEPARTMENTS.map(dept => {
    // Computing active department enrollments
    let count = 0;
    if (dept.code === "CS") {
      count = State.students.filter(s => s.course === "Computer Science" || s.course === "Software Engineering" || s.course === "Cyber Security").length;
    } else if (dept.code === "IS") {
      count = State.students.filter(s => s.course === "Data Science").length;
    } else if (dept.code === "AI") {
      count = State.students.filter(s => s.course === "AI & Robotics").length;
    }
    
    // Status text
    const pct = total > 0 ? (count / total) * 100 : 0;
    let loadStatus = "Optimized";
    let statusClass = "active";
    if (pct > 50) {
      loadStatus = "High Load";
      statusClass = "suspended";
    } else if (pct < 15) {
      loadStatus = "Under-Enrolled";
      statusClass = "inactive";
    }
    
    return `
      <tr>
        <td><strong>${dept.name}</strong></td>
        <td>${dept.head}</td>
        <td><strong style="color: var(--color-accent);">${count} Students</strong> (${Math.round(pct)}%)</td>
        <td><span class="status-badge ${statusClass}">${loadStatus}</span></td>
      </tr>
    `;
  }).join("");
}

// 7. Event Listeners Configurator
function setupEventListeners() {
  // Sidebar Toggle collapsing
  DOM.sidebarToggle.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-collapsed");
    const isCollapsed = document.body.classList.contains("sidebar-collapsed");
    DOM.toggleIcon.innerHTML = isCollapsed 
      ? `<polyline points="9 18 15 12 9 6"></polyline>`
      : `<polyline points="15 18 9 12 15 6"></polyline>`;
  });
  
  // Tab Switching
  DOM.menuItems.forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      
      const tabName = item.getAttribute("data-tab");
      
      // Update Menu active states
      DOM.menuItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      
      // Update Tab Panel Active Status
      DOM.panels.forEach(panel => {
        panel.classList.remove("active");
        if (panel.id === `panel-${tabName}`) {
          panel.classList.add("active");
        }
      });
      
      // Update Page Headers
      updateHeaderInfo(tabName);
      
      // Show/Hide page-specific actions
      if (tabName === "students") {
        DOM.globalSearchWrapper.style.display = "block";
      } else {
        DOM.globalSearchWrapper.style.display = "none";
      }
      
      // Re-trigger bar chart animation on navigation to Dashboard
      if (tabName === "dashboard") {
        animateDashboardCharts();
      }
    });
  });
  
  // Filter Listeners
  DOM.filterCourse.addEventListener("change", e => {
    State.filters.course = e.target.value;
    State.pagination.currentPage = 1;
    renderStudents();
  });
  
  DOM.filterStatus.addEventListener("change", e => {
    State.filters.status = e.target.value;
    State.pagination.currentPage = 1;
    renderStudents();
  });
  
  // Search Input listener
  DOM.tableSearch.addEventListener("input", e => {
    State.filters.search = e.target.value;
    State.pagination.currentPage = 1;
    renderStudents();
  });
  
  // Pagination click events
  DOM.prevPageBtn.addEventListener("click", () => {
    if (State.pagination.currentPage > 1) {
      State.pagination.currentPage--;
      renderStudents();
    }
  });
  
  DOM.nextPageBtn.addEventListener("click", () => {
    State.pagination.currentPage++;
    renderStudents();
  });
  
  // Modal handlers
  DOM.openAddModalBtn.addEventListener("click", () => openStudentModal());
  DOM.closeModalBtn.addEventListener("click", closeStudentModal);
  DOM.cancelModalBtn.addEventListener("click", closeStudentModal);
  
  // Close modal when clicking on overlay background
  DOM.studentModal.addEventListener("click", e => {
    if (e.target === DOM.studentModal) closeStudentModal();
  });
  
  // Form submission CRUD
  DOM.studentForm.addEventListener("submit", handleFormSubmit);
  
  // Clear activity log
  DOM.clearActivityLog.addEventListener("click", () => {
    State.activityLog = [];
    saveActivityLogToLocalStorage();
    renderActivityLog();
    showToast("Activity log logs cleared.", "success");
  });
  
  // Settings Panel adjustments
  DOM.settingSchoolName.addEventListener("change", e => {
    State.settings.schoolName = e.target.value;
    saveSettingsToLocalStorage();
    applySchoolName(State.settings.schoolName);
    showToast("School title updated.", "success");
  });
  
  DOM.settingItemsPerPage.addEventListener("change", e => {
    State.settings.itemsPerPage = parseInt(e.target.value);
    State.pagination.itemsPerPage = State.settings.itemsPerPage;
    saveSettingsToLocalStorage();
    renderStudents();
    showToast(`Items per page set to ${State.settings.itemsPerPage}`, "success");
  });
  
  DOM.settingAccentTheme.addEventListener("change", e => {
    State.settings.theme = e.target.value;
    saveSettingsToLocalStorage();
    applyTheme(State.settings.theme);
    showToast(`Theme changed to ${e.target.value.replace("-", " ")}`, "success");
  });
  
  // Database Reset handler
  DOM.btnResetDb.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset the system database? All your local student records will be erased!")) {
      localStorage.removeItem("aegis_students");
      localStorage.removeItem("aegis_activity_log");
      localStorage.removeItem("aegis_settings");
      
      // Reload defaults
      State.settings = {
        schoolName: "Aegis Academy of Technology",
        theme: "indigo-cyan",
        itemsPerPage: 5
      };
      
      DOM.settingSchoolName.value = State.settings.schoolName;
      DOM.settingItemsPerPage.value = State.settings.itemsPerPage;
      DOM.settingAccentTheme.value = State.settings.theme;
      
      loadState();
      applyTheme(State.settings.theme);
      applySchoolName(State.settings.schoolName);
      renderAll();
      logActivity("Database registry factory reset completed.");
      showToast("Database restored to default registry values.", "success");
    }
  });
}

function updateHeaderInfo(tabName) {
  const titles = {
    dashboard: { title: "Dashboard Overview", subtitle: `Welcome back, Admin. Here's the general snapshot of ${State.settings.schoolName}.` },
    students: { title: "Student Registry", subtitle: "Manage, filter, add or delete records of all registered students." },
    courses: { title: "Enrolled Programs & Courses", subtitle: "Review course structures, codes, terms and enrollments." },
    reports: { title: "Analytical Reports", subtitle: "Visual data indicators, departmental load balance, and grades." },
    settings: { title: "System Settings", subtitle: "Customize the institute profile name, layout theme details, or clean resources." }
  };
  
  DOM.pageTitle.textContent = titles[tabName].title;
  DOM.pageSubtitle.textContent = titles[tabName].subtitle;
}

// Accent palette styling changes on root document
function applyTheme(themeName) {
  const root = document.documentElement;
  if (themeName === "purple-pink") {
    root.style.setProperty("--color-primary", "#a855f7"); // Purple
    root.style.setProperty("--color-primary-glow", "rgba(168, 85, 247, 0.3)");
    root.style.setProperty("--color-secondary", "#ec4899"); // Pink
    root.style.setProperty("--color-accent", "#f43f5e"); // Rose-Red
    root.style.setProperty("--color-accent-glow", "rgba(244, 63, 94, 0.2)");
  } else if (themeName === "emerald-green") {
    root.style.setProperty("--color-primary", "#10b981"); // Emerald
    root.style.setProperty("--color-primary-glow", "rgba(16, 185, 129, 0.3)");
    root.style.setProperty("--color-secondary", "#14b8a6"); // Teal
    root.style.setProperty("--color-accent", "#84cc16"); // Lime
    root.style.setProperty("--color-accent-glow", "rgba(132, 204, 22, 0.2)");
  } else {
    // Indigo-cyan (default)
    root.style.setProperty("--color-primary", "#6366f1");
    root.style.setProperty("--color-primary-glow", "rgba(99, 102, 241, 0.3)");
    root.style.setProperty("--color-secondary", "#a855f7");
    root.style.setProperty("--color-accent", "#06b6d4");
    root.style.setProperty("--color-accent-glow", "rgba(6, 182, 212, 0.2)");
  }
}

function applySchoolName(schoolName) {
  const logoText = document.querySelector(".logo-text");
  if (logoText) {
    // Simple short logo truncation
    const words = schoolName.split(" ");
    logoText.textContent = words.slice(0, 2).join(" ");
  }
  
  // If active tab is dashboard/settings, refresh subtitle
  const activeMenu = document.querySelector(".menu-item.active");
  if (activeMenu) {
    updateHeaderInfo(activeMenu.getAttribute("data-tab"));
  }
}

// 8. CRUD Operations
function openStudentModal(student = null) {
  DOM.studentForm.reset();
  
  if (student) {
    DOM.modalTitleText.textContent = "Modify Student Profile";
    DOM.studentIdField.value = student.id;
    DOM.studentNameInput.value = student.name;
    DOM.studentEmailInput.value = student.email;
    DOM.studentCourseInput.value = student.course;
    DOM.studentStatusInput.value = student.status;
  } else {
    DOM.modalTitleText.textContent = "Add Student Profile";
    DOM.studentIdField.value = "";
  }
  
  DOM.studentModal.classList.add("active");
  DOM.studentNameInput.focus();
}

function closeStudentModal() {
  DOM.studentModal.classList.remove("active");
  DOM.studentForm.reset();
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  const id = DOM.studentIdField.value;
  const name = DOM.studentNameInput.value.trim();
  const email = DOM.studentEmailInput.value.trim();
  const course = DOM.studentCourseInput.value;
  const status = DOM.studentStatusInput.value;
  
  if (!name || !email || !course || !status) {
    showToast("Please fill all required inputs.", "danger");
    return;
  }
  
  if (id) {
    // UPDATE MODE
    const index = State.students.findIndex(s => s.id === id);
    if (index !== -1) {
      State.students[index] = {
        ...State.students[index],
        name,
        email,
        course,
        status
      };
      
      logActivity(`Updated details for student ${name} (${id}).`);
      showToast(`Successfully modified record for ${name}.`, "success");
    }
  } else {
    // CREATE MODE
    // Generate a unique incremental custom ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000); // 4 digit random
    const newId = `STU2026${randomSuffix}`;
    const today = new Date().toISOString().split('T')[0];
    
    const newStudent = {
      id: newId,
      name,
      email,
      course,
      status,
      enrollDate: today
    };
    
    State.students.push(newStudent);
    logActivity(`Added student ${name} under program ID: ${newId}.`);
    showToast(`Successfully registered ${name}!`, "success");
  }
  
  saveStudentsToLocalStorage();
  renderAll();
  closeStudentModal();
}

// Edit handler exposed globally for inline HTML click events
window.handleEditStudent = function(id) {
  const student = State.students.find(s => s.id === id);
  if (student) {
    openStudentModal(student);
  }
};

// Delete handler exposed globally
window.handleDeleteStudent = function(id) {
  const student = State.students.find(s => s.id === id);
  if (!student) return;
  
  if (confirm(`Are you sure you want to delete the student profile for ${student.name}? This action is irreversible.`)) {
    State.students = State.students.filter(s => s.id !== id);
    logActivity(`Deleted student record for ${student.name} (${id}).`);
    saveStudentsToLocalStorage();
    renderAll();
    showToast(`Student profile for ${student.name} was removed.`, "success");
  }
};

// 9. Boot system
document.addEventListener("DOMContentLoaded", init);
