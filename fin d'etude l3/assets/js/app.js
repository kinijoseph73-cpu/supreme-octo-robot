(function () {
  const data = window.ISPA_DATA;
  const page = document.body.dataset.page;
  const filterKey = "ispa.filters";
  const navItems = [
    { page: "dashboard", label: "Dashboard", desc: "Vue globale", icon: "◈", href: "./index.html", roles: ["admin", "staff", "direction"] },
    { page: "students", label: "Etudiants", desc: "Cohortes et profils", icon: "◉", href: "./students.html", roles: ["admin", "staff", "direction"] },
    { page: "students-risk", label: "Risques", desc: "Alertes critiques", icon: "△", href: "./students-risk.html", roles: ["admin", "staff", "direction"] },
    { page: "programs", label: "Programmes", desc: "Performance filieres", icon: "◎", href: "./programs.html", roles: ["admin", "staff", "direction"] },
    { page: "analytics", label: "Analytics", desc: "BI et export", icon: "◌", href: "./analytics.html", roles: ["admin", "direction", "staff"] },
    { page: "departments", label: "Departements", desc: "Comparaison globale", icon: "▣", href: "./departments.html", roles: ["admin", "direction"] },
    { page: "admin", label: "Administration", desc: "Roles et donnees", icon: "⚙", href: "./admin.html", roles: ["admin"] }
  ];
  const defaults = { year: "2025", semester: "S1", role: "admin", program: "all" };

  function getQueryFilters() {
    const params = new URLSearchParams(window.location.search);
    return {
      year: params.get("year"),
      semester: params.get("semester"),
      role: params.get("role"),
      program: params.get("program")
    };
  }

  function getFilters() {
    const stored = JSON.parse(localStorage.getItem(filterKey) || "null");
    const query = Object.fromEntries(Object.entries(getQueryFilters()).filter(([, value]) => value));
    return { ...defaults, ...(stored || {}), ...query };
  }

  function setFilters(filters) {
    localStorage.setItem(filterKey, JSON.stringify(filters));
  }

  function opt(value, selected) {
    return `<option value="${value}" ${selected === value ? "selected" : ""}>${value}</option>`;
  }

  function riskClass(value) {
    if (value >= 70) return "risk-high";
    if (value >= 35) return "risk-medium";
    return "risk-low";
  }

  function statusClass(value) {
    if (/latence|revision/i.test(value)) return "status-warn";
    if (/actif|synchronise/i.test(value)) return "status-ok";
    return "status-danger";
  }

  function currentActive(itemPage) {
    return itemPage === page || (page === "student-detail" && itemPage === "students") || (page === "program-detail" && itemPage === "programs");
  }

  function renderSidebar(filters) {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;
    const allowed = navItems.filter((item) => item.roles.includes(filters.role));
    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <div class="brand-mark">IS</div>
        <div class="brand-title">ISPA</div>
        <div class="brand-subtitle">Intelligence numerique</div>
      </div>
      <nav class="sidebar-nav">
        ${allowed.map((item) => `
          <a class="nav-item ${currentActive(item.page) ? "active" : ""}" href="${item.href}">
            <span class="nav-icon">${item.icon}</span>
            <span class="nav-copy">
              <span class="nav-label">${item.label}</span>
              <span class="nav-desc">${item.desc}</span>
            </span>
          </a>
        `).join("")}
      </nav>
      <div class="sidebar-footer">
        <div class="status-pill">Sources synchronisees</div>
        <div style="margin-top:8px;">Contexte conserve par filtres globaux.</div>
      </div>
    `;
  }

  function renderFilterBar(filters) {
    const host = document.getElementById("filter-bar");
    if (!host) return;
    host.innerHTML = `
      <select class="filter-control" data-filter="year">${data.filters.year.map((v) => opt(v, filters.year)).join("")}</select>
      <select class="filter-control" data-filter="semester">${data.filters.semester.map((v) => opt(v, filters.semester)).join("")}</select>
      <select class="filter-control" data-filter="program">${data.filters.program.map((v) => opt(v, filters.program)).join("")}</select>
      <select class="filter-control" data-filter="role">${data.filters.role.map((v) => opt(v, filters.role)).join("")}</select>
    `;
    host.querySelectorAll("[data-filter]").forEach((node) => {
      node.addEventListener("change", (event) => {
        const next = { ...filters, [event.target.dataset.filter]: event.target.value };
        setFilters(next);
        const params = new URLSearchParams(window.location.search);
        Object.entries(next).forEach(([key, value]) => params.set(key, value));
        window.location.search = params.toString();
      });
    });
  }

  function filteredStudents(filters) {
    return data.students.filter((student) => filters.program === "all" || student.program === filters.program);
  }

  function renderKpis(targetId, items) {
    const host = document.getElementById(targetId);
    if (!host) return;
    host.innerHTML = items.map((item) => `
      <a class="kpi-card" style="--card-color:${item.color}" href="${item.href || "#"}">
        <div class="kpi-label">${item.label}</div>
        <div class="kpi-value">${item.value}</div>
        <div class="kpi-meta">${item.meta}</div>
      </a>
    `).join("");
  }

  function renderStudentTable(students, targetId, compact = false) {
    const tbody = document.getElementById(targetId);
    if (!tbody) return;
    tbody.innerHTML = students.map((student) => {
      if (compact) {
        return `
          <tr>
            <td>${student.name}</td>
            <td>${student.programName}</td>
            <td>${student.attendance}%</td>
            <td>${student.average}/20</td>
            <td><span class="risk-badge ${riskClass(student.risk)}">${student.risk}%</span></td>
            <td><a class="text-link" href="./student-detail.html?id=${student.id}">Voir profil</a></td>
          </tr>
        `;
      }
      return `
        <tr>
          <td>${student.matricule}</td>
          <td>${student.name}</td>
          <td>${student.programName}</td>
          <td>${student.level}</td>
          <td>${student.average}/20</td>
          <td>${student.attendance}%</td>
          <td><span class="risk-badge ${riskClass(student.risk)}">${student.risk}%</span></td>
          <td><a class="text-link" href="./student-detail.html?id=${student.id}">Voir profil</a></td>
        </tr>
      `;
    }).join("");
  }

  function renderRiskTable(filters) {
    const tbody = document.getElementById("students-risk-table");
    if (!tbody) return;
    const students = filteredStudents(filters).filter((student) => student.risk >= 35).sort((a, b) => b.risk - a.risk);
    tbody.innerHTML = students.map((student) => `
      <tr>
        <td>${student.name}</td>
        <td>${student.programName}</td>
        <td>${student.attendance}%</td>
        <td>${student.average}/20</td>
        <td>${student.lms} h/sem</td>
        <td><span class="risk-badge ${riskClass(student.risk)}">${student.risk}%</span></td>
        <td>
          <div class="inline-actions">
            <a class="text-link" href="./student-detail.html?id=${student.id}">Voir profil</a>
            <a class="text-link" href="#">Alerter</a>
            <a class="text-link" href="#">Rapport</a>
          </div>
        </td>
      </tr>
    `).join("");
  }

  function renderProgramsTable() {
    const tbody = document.getElementById("programs-table");
    if (!tbody) return;
    tbody.innerHTML = data.programs.map((program) => `
      <tr>
        <td>${program.name}</td>
        <td>${program.department}</td>
        <td>${program.students}</td>
        <td>${program.success}%</td>
        <td>${program.attendance}%</td>
        <td><span class="risk-badge ${riskClass(program.risk)}">${program.risk}%</span></td>
        <td><a class="text-link" href="./program-detail.html?id=${program.id}&year=2025">Ouvrir</a></td>
      </tr>
    `).join("");
  }

  function renderDepartmentsTable() {
    const tbody = document.getElementById("departments-table");
    if (!tbody) return;
    tbody.innerHTML = data.departments.map((department) => `
      <tr>
        <td>${department.name}</td>
        <td>${department.programs}</td>
        <td>${department.students}</td>
        <td>${department.success}%</td>
        <td><span class="risk-badge ${riskClass(department.risk)}">${department.risk}%</span></td>
        <td>${department.occupation}%</td>
      </tr>
    `).join("");
  }

  function renderAdmin() {
    const users = document.getElementById("admin-users");
    if (users) {
      users.innerHTML = data.adminUsers.map((user) => `
        <tr>
          <td>${user.name}</td>
          <td>${user.role}</td>
          <td>${user.scope}</td>
          <td>${user.lastActivity}</td>
          <td><span class="status-badge ${statusClass(user.status)}">${user.status}</span></td>
        </tr>
      `).join("");
    }
    const pipelines = document.getElementById("admin-pipelines");
    if (pipelines) {
      pipelines.innerHTML = data.pipelines.map((pipeline) => `
        <div class="stack-item">
          <strong>${pipeline.name}</strong>
          <span>${pipeline.detail}</span>
          <div style="margin-top:8px;"><span class="status-badge ${statusClass(pipeline.status)}">${pipeline.status}</span></div>
        </div>
      `).join("");
    }
  }

  function renderAlerts() {
    const host = document.getElementById("dashboard-alerts");
    if (!host) return;
    host.innerHTML = data.alerts.map((alert) => `
      <div class="stack-item">
        <strong>${alert.title}</strong>
        <span>${alert.body}</span>
      </div>
    `).join("");
  }

  function renderInsights() {
    const host = document.getElementById("analytics-insights");
    if (!host) return;
    host.innerHTML = data.analyticsInsights.map((insight) => `
      <article class="insight-card">
        <h3>${insight.title}</h3>
        <p>${insight.text}</p>
      </article>
    `).join("");
  }

  function bindStudentSearch(filters) {
    const search = document.getElementById("student-search");
    if (!search) return;
    const apply = () => {
      const value = search.value.trim().toLowerCase();
      const students = filteredStudents(filters).filter((student) =>
        [student.name, student.programName, student.level, student.matricule].join(" ").toLowerCase().includes(value)
      );
      renderStudentTable(students, "students-table");
    };
    search.addEventListener("input", apply);
  }

  function getStudentById() {
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    return data.students.find((student) => student.id === id) || data.students[0];
  }

  function getProgramById() {
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    return data.programs.find((program) => program.id === id) || data.programs[0];
  }

  function renderStudentDetail() {
    const student = getStudentById();
    const title = document.getElementById("student-name");
    if (title) title.textContent = `${student.name} - ${student.programName}`;

    const summary = document.getElementById("student-summary");
    if (summary) {
      summary.innerHTML = [
        ["Matricule", student.matricule],
        ["Niveau", student.level],
        ["Moyenne", `${student.average}/20`],
        ["Assiduite", `${student.attendance}%`],
        ["Risque", `${student.risk}%`],
        ["Usage LMS", `${student.lms} h/sem`]
      ].map(([label, value]) => `<div class="detail-item"><strong>${label}</strong><span>${value}</span></div>`).join("");
    }

    const modules = document.getElementById("student-modules");
    if (modules) {
      modules.innerHTML = student.modules.map((item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.grade}/20</td>
          <td><span class="status-badge ${/Critique/.test(item.status) ? "status-danger" : /Fragile|surveillance/i.test(item.status) ? "status-warn" : "status-ok"}">${item.status}</span></td>
        </tr>
      `).join("");
    }

    const actions = document.getElementById("student-actions");
    if (actions) {
      actions.innerHTML = student.actions.map((action) => `<div class="stack-item"><strong>Action recommandee</strong><span>${action}</span></div>`).join("");
    }

    chart("chart-student-history", "line", {
      labels: student.history.labels,
      datasets: [
        { label: "Moyenne", data: student.history.average, borderColor: "#00e5a0", backgroundColor: "rgba(0,229,160,0.1)", tension: 0.35 },
        { label: "Assiduite", data: student.history.attendance, borderColor: "#4fb7ff", backgroundColor: "rgba(79,183,255,0.08)", tension: 0.35 }
      ]
    });
  }

  function renderProgramDetail() {
    const program = getProgramById();
    const title = document.getElementById("program-name");
    if (title) title.textContent = `${program.name} - ${program.department}`;

    const summary = document.getElementById("program-summary");
    if (summary) {
      summary.innerHTML = [
        ["Etudiants", program.students],
        ["Reussite", `${program.success}%`],
        ["Assiduite", `${program.attendance}%`],
        ["Risque", `${program.risk}%`],
        ["Charge", `${program.load}%`]
      ].map(([label, value]) => `<div class="detail-item"><strong>${label}</strong><span>${value}</span></div>`).join("");
    }

    const programStudents = document.getElementById("program-students");
    if (programStudents) {
      programStudents.innerHTML = data.students
        .filter((student) => student.program === program.code)
        .sort((a, b) => b.risk - a.risk)
        .map((student) => `
          <tr>
            <td><a class="text-link" href="./student-detail.html?id=${student.id}">${student.name}</a></td>
            <td>${student.level}</td>
            <td>${student.average}/20</td>
            <td><span class="risk-badge ${riskClass(student.risk)}">${student.risk}%</span></td>
          </tr>
        `).join("");
    }

    const courses = document.getElementById("program-courses");
    if (courses) {
      courses.innerHTML = program.criticalCourses.map((course) => `<div class="stack-item"><strong>${course}</strong><span>Module a suivre de pres pour ce programme.</span></div>`).join("");
    }

    chart("chart-program-history", "line", {
      labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"],
      datasets: [{ label: "Reussite", data: program.trend, borderColor: "#00e5a0", backgroundColor: "rgba(0,229,160,0.1)", fill: true, tension: 0.35 }]
    });
  }

  function chartOptions() {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#7f91aa", boxWidth: 10, font: { family: "'DM Mono', monospace", size: 10 } } }
      },
      scales: {
        x: { ticks: { color: "#7f91aa", font: { family: "'DM Mono', monospace", size: 10 } }, grid: { color: "rgba(34,48,67,0.55)" } },
        y: { ticks: { color: "#7f91aa", font: { family: "'DM Mono', monospace", size: 10 } }, grid: { color: "rgba(34,48,67,0.55)" } }
      }
    };
  }

  function chart(id, type, dataConfig, options = {}) {
    const canvas = document.getElementById(id);
    if (!canvas || !window.Chart) return;
    return new window.Chart(canvas, { type, data: dataConfig, options: { ...chartOptions(), ...options } });
  }

  function renderCharts(filters) {
    if (page === "dashboard") {
      chart("chart-success", "line", {
        labels: ["S1 2024", "S2 2024", "S1 2025", "S2 2025", "S1 2026"],
        datasets: [{ label: "Reussite", data: [68, 70, 71, 72, 73], borderColor: "#00e5a0", backgroundColor: "rgba(0,229,160,0.12)", fill: true, tension: 0.35 }]
      });
      chart("chart-programs", "bar", {
        labels: data.programs.map((program) => program.name),
        datasets: [{ label: "Reussite", data: data.programs.map((program) => program.success), backgroundColor: ["#00e5a0", "#4fb7ff", "#f7c94b", "#ff7a45", "#8b7cf5"] }]
      }, { plugins: { legend: { display: false } } });
      chart("chart-risk-scatter", "scatter", {
        datasets: [{ label: "Etudiants", data: filteredStudents(filters).map((student) => ({ x: student.attendance, y: student.risk })), backgroundColor: filteredStudents(filters).map((student) => student.risk >= 70 ? "#ff5b6b" : student.risk >= 35 ? "#f59e0b" : "#00e5a0") }]
      }, { scales: { x: { title: { display: true, text: "Assiduite (%)", color: "#7f91aa" } }, y: { title: { display: true, text: "Risque (%)", color: "#7f91aa" } } } });
    }

    if (page === "students") {
      chart("chart-levels", "bar", { labels: ["L1", "L2", "L3", "M1"], datasets: [{ label: "Etudiants", data: [980, 870, 620, 377], backgroundColor: "#4fb7ff" }] }, { plugins: { legend: { display: false } } });
      chart("chart-attendance", "bar", { labels: data.programs.map((program) => program.name), datasets: [{ label: "Assiduite", data: data.programs.map((program) => program.attendance), backgroundColor: "#f7c94b" }] }, { plugins: { legend: { display: false } } });
    }

    if (page === "students-risk") {
      chart("chart-risk-distribution", "bar", { labels: filteredStudents(filters).filter((student) => student.risk >= 35).sort((a, b) => b.risk - a.risk).map((student) => student.name), datasets: [{ label: "Risque", data: filteredStudents(filters).filter((student) => student.risk >= 35).sort((a, b) => b.risk - a.risk).map((student) => student.risk), backgroundColor: "#ff5b6b" }] }, { plugins: { legend: { display: false } } });
    }

    if (page === "programs") {
      chart("chart-program-success", "bar", { labels: data.programs.map((program) => program.name), datasets: [{ label: "Reussite", data: data.programs.map((program) => program.success), backgroundColor: "#00e5a0" }] }, { plugins: { legend: { display: false } } });
      chart("chart-program-risk", "bar", { labels: data.programs.map((program) => program.name), datasets: [{ label: "Risque", data: data.programs.map((program) => program.risk), backgroundColor: "#ff7a45" }] }, { plugins: { legend: { display: false } } });
    }

    if (page === "analytics") {
      chart("chart-projection", "line", { labels: ["S1 2026", "S2 2026", "S1 2027", "S2 2027", "S1 2028"], datasets: [{ label: "Scenario realiste", data: [73, 74, 75, 76, 78], borderColor: "#00e5a0", backgroundColor: "rgba(0,229,160,0.1)", fill: true, tension: 0.35 }, { label: "Sans action", data: [73, 72, 71, 70, 69], borderColor: "#ff7a45", tension: 0.35 }] });
      chart("chart-lms", "line", { labels: ["08h", "10h", "12h", "14h", "16h", "18h", "20h"], datasets: [{ label: "Sessions LMS", data: [120, 180, 140, 210, 280, 190, 110], borderColor: "#4fb7ff", tension: 0.35 }] });
      chart("chart-correlation", "scatter", { datasets: [{ label: "Etudiants", data: data.students.map((student) => ({ x: student.attendance, y: student.average })), backgroundColor: "#f7c94b" }] }, { scales: { x: { title: { display: true, text: "Assiduite (%)", color: "#7f91aa" } }, y: { title: { display: true, text: "Moyenne /20", color: "#7f91aa" } } } });
      chart("chart-satisfaction", "doughnut", { labels: ["Pedagogie", "Services", "Numerique", "Infrastructure"], datasets: [{ data: [4.1, 3.7, 3.9, 3.5], backgroundColor: ["#00e5a0", "#4fb7ff", "#f7c94b", "#ff7a45"] }] }, { scales: {} });
    }

    if (page === "departments") {
      chart("chart-department-success", "bar", { labels: data.departments.map((department) => department.name), datasets: [{ label: "Reussite", data: data.departments.map((department) => department.success), backgroundColor: "#00e5a0" }] }, { plugins: { legend: { display: false } } });
      chart("chart-department-load", "bar", { labels: data.departments.map((department) => department.name), datasets: [{ label: "Occupation", data: data.departments.map((department) => department.occupation), backgroundColor: "#4fb7ff" }] }, { plugins: { legend: { display: false } } });
    }
  }

  function renderPage() {
    const filters = getFilters();
    setFilters(filters);
    renderSidebar(filters);
    renderFilterBar(filters);
    renderKpis("dashboard-kpis", data.kpis.dashboard);
    renderKpis("students-kpis", data.kpis.students);
    renderAlerts();
    renderInsights();
    renderStudentTable(filteredStudents(filters), "students-table");
    renderStudentTable(filteredStudents(filters).filter((student) => student.risk >= 35).sort((a, b) => b.risk - a.risk).slice(0, 4), "risk-table", true);
    renderRiskTable(filters);
    renderProgramsTable();
    renderDepartmentsTable();
    renderAdmin();
    bindStudentSearch(filters);
    renderStudentDetail();
    renderProgramDetail();
    renderCharts(filters);
  }

  document.addEventListener("DOMContentLoaded", renderPage);
})();
