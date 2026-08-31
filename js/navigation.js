/* ==========================================================
   VisionAttend - Navigation & Sidebar Controller
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  initMobileNav();
  if (window.lucide) window.lucide.createIcons();
});

function renderSidebar() {
  const sidebarContainer = document.getElementById("sidebar-container");
  if (!sidebarContainer) return;

  const user = window.vaStorage ? window.vaStorage.getUser() : { role: 'teacher', name: 'Dr. Aris Thorne' };
  const isTeacher = user.role === 'teacher';
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const teacherLinks = [
    { label: "Dashboard", href: "teacher-dashboard.html", icon: "layout-dashboard" },
    { label: "My Classrooms", href: "teacher-classroom.html", icon: "book-open" },
    { label: "Create Classroom", href: "create-classroom.html", icon: "plus-circle" },
    { label: "Live Session", href: "live-attendance.html", icon: "video", badge: "AI Live" },
    { label: "Attendance", href: "attendance.html", icon: "clipboard-check" },
    { label: "Analytics", href: "analytics.html", icon: "bar-chart-3" },
    { label: "Profile", href: "profile.html", icon: "user" }
  ];

  const studentLinks = [
    { label: "Dashboard", href: "student-dashboard.html", icon: "layout-dashboard" },
    { label: "My Classrooms", href: "student-classroom.html", icon: "book-open" },
    { label: "Join Classroom", href: "join-classroom.html", icon: "scan-line" },
    { label: "Attendance", href: "student-attendance.html", icon: "clipboard-check" },
    { label: "Profile", href: "profile.html", icon: "user" }
  ];

  const navItems = isTeacher ? teacherLinks : studentLinks;

  let linksHtml = navItems.map(item => {
    const isActive = currentPage === item.href || (currentPage === "" && item.href === "teacher-dashboard.html");
    const badgeHtml = item.badge ? `<span class="badge badge-success" style="font-size: 10px; padding: 2px 6px; margin-left: auto;">${item.badge}</span>` : '';
    return `
      <a href="${item.href}" class="nav-item ${isActive ? 'active' : ''}">
        <i data-lucide="${item.icon}"></i>
        <span>${item.label}</span>
        ${badgeHtml}
      </a>
    `;
  }).join("");

  const oppositeRole = isTeacher ? "student" : "teacher";
  const switchLabel = isTeacher ? "Switch to Student View" : "Switch to Teacher View";

  sidebarContainer.innerHTML = `
    <aside class="sidebar">
      <div class="sidebar-header">
        <a href="${isTeacher ? 'teacher-dashboard.html' : 'student-dashboard.html'}" style="display: flex; align-items: center; gap: 12px; text-decoration: none;">
          <div class="sidebar-logo">
            <i data-lucide="scan-face"></i>
          </div>
          <div class="sidebar-brand-text">
            <span class="sidebar-brand-name">VisionAttend</span>
            <span class="sidebar-brand-tagline">Attendance, Reimagined.</span>
          </div>
        </a>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-title">${isTeacher ? 'Teacher Workspace' : 'Student Portal'}</div>
        ${linksHtml}
      </nav>

      <div class="sidebar-footer">
        <div style="margin-bottom: 12px;">
          <button onclick="window.authManager.switchRole('${oppositeRole}')" class="btn btn-secondary btn-sm" style="width: 100%; font-size: 12px; padding: 0 8px; justify-content: space-between;">
            <span style="display: flex; align-items: center; gap: 6px;">
              <i data-lucide="refresh-cw" style="width: 14px; height: 14px;"></i>
              ${switchLabel}
            </span>
            <i data-lucide="arrow-right" style="width: 12px; height: 12px;"></i>
          </button>
        </div>

        <div class="user-profile-card" onclick="window.location.href='profile.html'">
          <div class="avatar avatar-online">
            ${user.avatar || (isTeacher ? 'AT' : 'AS')}
          </div>
          <div class="user-info">
            <div class="user-name">${user.name}</div>
            <div class="user-role">${isTeacher ? 'Faculty / Professor' : 'Student • ' + (user.rollNumber || 'CS21B001')}</div>
          </div>
          <a href="javascript:void(0)" onclick="event.stopPropagation(); window.authManager.logout();" title="Sign Out" style="color: var(--text-muted); padding: 4px;">
            <i data-lucide="log-out" style="width: 16px; height: 16px;"></i>
          </a>
        </div>
      </div>
    </aside>
    <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
  `;
}

function initMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const backdrop = document.getElementById("sidebar-backdrop");
  const sidebar = document.querySelector(".sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("mobile-open");
      if (backdrop) backdrop.classList.toggle("active");
    });
  }

  if (backdrop && sidebar) {
    backdrop.addEventListener("click", () => {
      sidebar.classList.remove("mobile-open");
      backdrop.classList.remove("active");
    });
  }
}
