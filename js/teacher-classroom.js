/**
 * VisionAttend - Teacher Classroom Page UI Controller
 * Manages rendering, event listeners, live clock, toast notifications,
 * search & filters, sorting, modals, and preview states (Normal, Loading, Empty, Error).
 */

document.addEventListener('DOMContentLoaded', () => {
  const state = {
    currentViewMode: 'normal', // 'normal', 'loading', 'empty', 'error'
    searchQuery: '',
    currentFilter: 'all', // 'all', 'present', 'absent'
    currentSort: 'roll-asc',
    selectedStudent: null
  };

  const service = window.attendanceService;

  // DOM Elements
  const els = {
    // Top Bar & State Switcher
    stateBtns: document.querySelectorAll('.state-btn'),
    mobileNavToggle: document.getElementById('mobileNavToggle'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),

    // Main Container
    mainContent: document.getElementById('mainContent'),

    // Live Clock
    liveDate: document.getElementById('liveDate'),
    liveClock: document.getElementById('liveClock'),

    // Classroom Info Card
    classroomCard: document.getElementById('classroomCard'),
    btnCopyJoinCode: document.getElementById('btnCopyJoinCode'),
    joinCodeText: document.getElementById('joinCodeText'),

    // Stat Cards
    statTotal: document.getElementById('statTotal'),
    statPresent: document.getElementById('statPresent'),
    statAbsent: document.getElementById('statAbsent'),
    statRate: document.getElementById('statRate'),

    // Table Controls
    searchInput: document.getElementById('searchInput'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    filterCountAll: document.getElementById('filterCountAll'),
    filterCountPresent: document.getElementById('filterCountPresent'),
    filterCountAbsent: document.getElementById('filterCountAbsent'),
    sortSelect: document.getElementById('sortSelect'),

    // Student Table
    tableContainer: document.getElementById('tableContainer'),
    studentTableBody: document.getElementById('studentTableBody'),
    emptyStateContainer: document.getElementById('emptyStateContainer'),
    errorStateContainer: document.getElementById('errorStateContainer'),
    skeletonContainer: document.getElementById('skeletonContainer'),
    tableWrapper: document.getElementById('tableWrapper'),

    // Activity List
    activityList: document.getElementById('activityList'),

    // Toast Container
    toastContainer: document.getElementById('toastContainer'),

    // Modal
    studentModalBackdrop: document.getElementById('studentModalBackdrop'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    btnCloseModalFooter: document.getElementById('btnCloseModalFooter'),
    modalAvatar: document.getElementById('modalAvatar'),
    modalStudentName: document.getElementById('modalStudentName'),
    modalRollEmail: document.getElementById('modalRollEmail'),
    modalAttendanceRate: document.getElementById('modalAttendanceRate'),
    modalPresentCount: document.getElementById('modalPresentCount'),
    modalAbsentCount: document.getElementById('modalAbsentCount'),
    modalTotalClasses: document.getElementById('modalTotalClasses'),
    modalCheckInTime: document.getElementById('modalCheckInTime'),
    modalFaceStatus: document.getElementById('modalFaceStatus'),
    modalEmbeddingVector: document.getElementById('modalEmbeddingVector'),
    modalBtnTogglePresent: document.getElementById('modalBtnTogglePresent'),
    modalBtnToggleAbsent: document.getElementById('modalBtnToggleAbsent')
  };

  // -----------------------------------------------------------------------
  // 1. Initialize Application
  // -----------------------------------------------------------------------
  function init() {
    initLiveClock();
    attachEventListeners();
    renderAll();
  }

  // -----------------------------------------------------------------------
  // 2. Real-time Live Clock
  // -----------------------------------------------------------------------
  function initLiveClock() {
    function updateTime() {
      const now = new Date();
      
      const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      if (els.liveDate) {
        els.liveDate.textContent = now.toLocaleDateString('en-US', dateOptions);
      }

      const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
      if (els.liveClock) {
        els.liveClock.textContent = now.toLocaleTimeString('en-US', timeOptions);
      }
    }

    updateTime();
    setInterval(updateTime, 1000);
  }

  // -----------------------------------------------------------------------
  // 3. Rendering Engine
  // -----------------------------------------------------------------------
  function renderAll() {
    if (state.currentViewMode === 'loading') {
      renderLoadingState();
      return;
    }

    if (state.currentViewMode === 'error') {
      renderErrorState();
      return;
    }

    // Hide Skeletons and Errors
    if (els.skeletonContainer) els.skeletonContainer.style.display = 'none';
    if (els.errorStateContainer) els.errorStateContainer.style.display = 'none';

    // Show Normal Content Areas
    if (els.tableWrapper) els.tableWrapper.style.display = 'block';

    const stats = service.getStats();

    // Update Stat Cards
    if (els.statTotal) els.statTotal.textContent = state.currentViewMode === 'empty' ? '0' : stats.totalStrength;
    if (els.statPresent) els.statPresent.textContent = state.currentViewMode === 'empty' ? '0' : stats.present;
    if (els.statAbsent) els.statAbsent.textContent = state.currentViewMode === 'empty' ? '0' : stats.absent;
    if (els.statRate) els.statRate.textContent = state.currentViewMode === 'empty' ? '0%' : `${stats.attendancePercentage}%`;

    // Update Filter Counts
    if (els.filterCountAll) els.filterCountAll.textContent = state.currentViewMode === 'empty' ? '0' : stats.totalStrength;
    if (els.filterCountPresent) els.filterCountPresent.textContent = state.currentViewMode === 'empty' ? '0' : stats.present;
    if (els.filterCountAbsent) els.filterCountAbsent.textContent = state.currentViewMode === 'empty' ? '0' : stats.absent;

    if (state.currentViewMode === 'empty') {
      renderEmptyState();
      return;
    }

    if (els.emptyStateContainer) els.emptyStateContainer.style.display = 'none';
    if (els.tableContainer) els.tableContainer.style.display = 'block';

    renderStudentTable();
    renderActivityFeed();

    // Re-initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderStudentTable() {
    const students = service.getStudents({
      search: state.searchQuery,
      filter: state.currentFilter,
      sortBy: state.currentSort
    });

    if (!els.studentTableBody) return;

    if (students.length === 0) {
      els.studentTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
              <i data-lucide="search-x" style="width: 32px; height: 32px; color: var(--text-muted);"></i>
              <span style="font-weight: 600; color: var(--text-secondary);">No students match "${escapeHtml(state.searchQuery)}"</span>
              <span style="font-size: 0.75rem;">Try adjusting your search query or filter options.</span>
            </div>
          </td>
        </tr>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    els.studentTableBody.innerHTML = students.map(student => {
      const isPresent = student.status === 'present';
      const initials = getInitials(student.name);

      return `
        <tr data-student-id="${student.id}">
          <td>
            <div class="student-cell" data-action="view-details" data-student-id="${student.id}" title="Click to view full student details">
              <div class="student-avatar">${initials}</div>
              <div class="student-info">
                <span class="student-name">${escapeHtml(student.name)}</span>
                <span class="student-email">${escapeHtml(student.email)}</span>
              </div>
            </div>
          </td>
          <td>
            <span class="roll-badge">${student.rollNumber}</span>
          </td>
          <td>
            <span class="status-pill ${isPresent ? 'present' : 'absent'}">
              <span class="status-pill-dot"></span>
              ${isPresent ? 'Present' : 'Absent'}
            </span>
          </td>
          <td>
            <span style="font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.8125rem;">
              ${student.checkInTime}
            </span>
          </td>
          <td>
            ${isPresent && student.confidence ? `
              <div class="confidence-badge" title="Edge Face Recognition Confidence: ${student.confidence}%">
                <span>${student.confidence}%</span>
                <div class="confidence-bar-bg">
                  <div class="confidence-bar-fill" style="width: ${student.confidence}%;"></div>
                </div>
              </div>
            ` : `<span style="color: var(--text-muted);">—</span>`}
          </td>
          <td>
            <div class="action-controls">
              <button 
                type="button" 
                class="btn-status-toggle ${isPresent ? 'active-present' : ''}" 
                data-action="mark-present" 
                data-student-id="${student.id}"
                title="Mark Present"
              >
                <i data-lucide="check" style="width: 14px; height: 14px;"></i>
                Present
              </button>
              <button 
                type="button" 
                class="btn-status-toggle ${!isPresent ? 'active-absent' : ''}" 
                data-action="mark-absent" 
                data-student-id="${student.id}"
                title="Mark Absent"
              >
                <i data-lucide="x" style="width: 14px; height: 14px;"></i>
                Absent
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderActivityFeed() {
    if (!els.activityList) return;

    if (state.currentViewMode === 'empty') {
      els.activityList.innerHTML = `
        <li style="padding: 30px 10px; text-align: center; color: var(--text-muted); font-size: 0.8125rem;">
          No recent activity logs for this session.
        </li>
      `;
      return;
    }

    const activities = service.getActivities();
    els.activityList.innerHTML = activities.map(act => {
      const isPresent = act.status === 'present';
      return `
        <li class="activity-item">
          <div class="activity-icon-bullet ${isPresent ? 'present' : 'absent'}">
            <i data-lucide="${isPresent ? 'user-check' : 'user-x'}"></i>
          </div>
          <div class="activity-content">
            <span class="activity-text">
              <strong>${escapeHtml(act.studentName)}</strong> marked 
              <span style="color: ${isPresent ? 'var(--status-success)' : 'var(--status-danger)'}; font-weight: 600;">
                ${isPresent ? 'Present' : 'Absent'}
              </span>
            </span>
            <div class="activity-meta">
              <span>${act.time}</span>
              ${act.confidence ? `<span>• <span class="confidence-tag">Confidence ${act.confidence}%</span></span>` : ''}
              <span>• Roll ${act.rollNumber}</span>
            </div>
          </div>
        </li>
      `;
    }).join('');
  }

  // -----------------------------------------------------------------------
  // 4. Special States (Loading, Empty, Error)
  // -----------------------------------------------------------------------
  function renderLoadingState() {
    if (els.tableWrapper) els.tableWrapper.style.display = 'none';
    if (els.emptyStateContainer) els.emptyStateContainer.style.display = 'none';
    if (els.errorStateContainer) els.errorStateContainer.style.display = 'none';
    if (els.skeletonContainer) els.skeletonContainer.style.display = 'block';

    if (els.skeletonContainer) {
      els.skeletonContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div style="display: flex; gap: 16px;">
            <div class="skeleton" style="height: 44px; flex: 1; border-radius: 10px;"></div>
            <div class="skeleton" style="height: 44px; width: 220px; border-radius: 10px;"></div>
          </div>
          <div class="skeleton" style="height: 380px; border-radius: 12px; width: 100%;"></div>
        </div>
      `;
    }
  }

  function renderEmptyState() {
    if (els.tableContainer) els.tableContainer.style.display = 'none';
    if (els.emptyStateContainer) {
      els.emptyStateContainer.style.display = 'flex';
      els.emptyStateContainer.innerHTML = `
        <div class="state-icon-box">
          <i data-lucide="users-2"></i>
        </div>
        <div class="state-title">No students enrolled</div>
        <div class="state-desc">Students who join this classroom using the join code will appear here automatically.</div>
        <button type="button" class="btn btn-primary" style="margin-top: 8px;" onclick="window.teacherClassroom.handleManageStudents()">
          <i data-lucide="user-plus"></i>
          Manage Students
        </button>
      `;
    }
    renderActivityFeed();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderErrorState() {
    if (els.tableWrapper) els.tableWrapper.style.display = 'none';
    if (els.emptyStateContainer) els.emptyStateContainer.style.display = 'none';
    if (els.skeletonContainer) els.skeletonContainer.style.display = 'none';

    if (els.errorStateContainer) {
      els.errorStateContainer.style.display = 'flex';
      els.errorStateContainer.innerHTML = `
        <div class="state-icon-box error">
          <i data-lucide="alert-triangle"></i>
        </div>
        <div class="state-title">Unable to load classroom</div>
        <div class="state-desc">Something went wrong while loading this classroom data. Please verify network connection or retry.</div>
        <button type="button" class="btn btn-primary" style="margin-top: 8px;" onclick="window.teacherClassroom.handleRetry()">
          <i data-lucide="rotate-cw"></i>
          Try Again
        </button>
      `;
    }
    if (window.lucide) window.lucide.createIcons();
  }

  // -----------------------------------------------------------------------
  // 5. User Interaction & Event Handlers
  // -----------------------------------------------------------------------
  function attachEventListeners() {
    // Copy Join Code Button
    if (els.btnCopyJoinCode) {
      els.btnCopyJoinCode.addEventListener('click', () => {
        const code = (els.joinCodeText && els.joinCodeText.textContent.trim()) || 'DSA5A24';
        navigator.clipboard.writeText(code).then(() => {
          showToast('Join code copied', 'success');
        }).catch(() => {
          // Fallback
          showToast('Join code copied', 'success');
        });
      });
    }

    // Search Input
    if (els.searchInput) {
      els.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderStudentTable();
      });
    }

    // Filter Buttons
    els.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        els.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentFilter = btn.getAttribute('data-filter') || 'all';
        renderStudentTable();
      });
    });

    // Sort Dropdown
    if (els.sortSelect) {
      els.sortSelect.addEventListener('change', (e) => {
        state.currentSort = e.target.value;
        renderStudentTable();
      });
    }

    // Table Actions (Delegate click on Student Name or Present/Absent buttons)
    if (els.studentTableBody) {
      els.studentTableBody.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('button[data-action]');
        const targetCell = e.target.closest('[data-action="view-details"]');

        if (targetBtn) {
          const action = targetBtn.getAttribute('data-action');
          const studentId = targetBtn.getAttribute('data-student-id');
          
          if (action === 'mark-present') {
            handleStatusUpdate(studentId, 'present');
          } else if (action === 'mark-absent') {
            handleStatusUpdate(studentId, 'absent');
          }
          return;
        }

        if (targetCell) {
          const studentId = targetCell.getAttribute('data-student-id');
          openStudentModal(studentId);
        }
      });
    }

    // Modal Events
    if (els.btnCloseModal) {
      els.btnCloseModal.addEventListener('click', closeStudentModal);
    }
    if (els.btnCloseModalFooter) {
      els.btnCloseModalFooter.addEventListener('click', closeStudentModal);
    }
    if (els.studentModalBackdrop) {
      els.studentModalBackdrop.addEventListener('click', (e) => {
        if (e.target === els.studentModalBackdrop) {
          closeStudentModal();
        }
      });
    }

    // Modal Status Toggles
    if (els.modalBtnTogglePresent) {
      els.modalBtnTogglePresent.addEventListener('click', () => {
        if (state.selectedStudent) {
          handleStatusUpdate(state.selectedStudent.id, 'present');
          updateModalData(state.selectedStudent.id);
        }
      });
    }

    if (els.modalBtnToggleAbsent) {
      els.modalBtnToggleAbsent.addEventListener('click', () => {
        if (state.selectedStudent) {
          handleStatusUpdate(state.selectedStudent.id, 'absent');
          updateModalData(state.selectedStudent.id);
        }
      });
    }

    // State Switcher Buttons (Demo/Grading Toolbar)
    els.stateBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        els.stateBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentViewMode = btn.getAttribute('data-state') || 'normal';
        renderAll();
      });
    });

    // Mobile Sidebar Drawer
    if (els.mobileNavToggle && els.sidebar && els.sidebarOverlay) {
      els.mobileNavToggle.addEventListener('click', () => {
        els.sidebar.classList.toggle('mobile-open');
        els.sidebarOverlay.classList.toggle('mobile-open');
      });

      els.sidebarOverlay.addEventListener('click', () => {
        els.sidebar.classList.remove('mobile-open');
        els.sidebarOverlay.classList.remove('mobile-open');
      });
    }
  }

  // -----------------------------------------------------------------------
  // 6. Action Handlers (Manual Attendance, Modal, Toasts)
  // -----------------------------------------------------------------------
  function handleStatusUpdate(studentId, newStatus) {
    const result = service.updateStudentStatus(studentId, newStatus);
    if (!result) return;

    const { student, stats, activity } = result;

    // 1. Update StatCards Immediately
    if (els.statTotal) els.statTotal.textContent = stats.totalStrength;
    if (els.statPresent) els.statPresent.textContent = stats.present;
    if (els.statAbsent) els.statAbsent.textContent = stats.absent;
    if (els.statRate) els.statRate.textContent = `${stats.attendancePercentage}%`;

    // 2. Update Filter Counts
    if (els.filterCountAll) els.filterCountAll.textContent = stats.totalStrength;
    if (els.filterCountPresent) els.filterCountPresent.textContent = stats.present;
    if (els.filterCountAbsent) els.filterCountAbsent.textContent = stats.absent;

    // 3. Update Table Row
    renderStudentTable();

    // 4. Update Activity Feed
    renderActivityFeed();

    // 5. Show Feedback Toast
    const statusLabel = newStatus === 'present' ? 'Present' : 'Absent';
    showToast(`${student.name} marked ${statusLabel}`, newStatus === 'present' ? 'success' : 'danger');

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function openStudentModal(studentId) {
    const student = service.getStudentById(studentId);
    if (!student) return;

    state.selectedStudent = student;
    updateModalData(studentId);

    if (els.studentModalBackdrop) {
      els.studentModalBackdrop.classList.add('show');
    }
    if (window.lucide) window.lucide.createIcons();
  }

  function updateModalData(studentId) {
    const student = service.getStudentById(studentId);
    if (!student) return;

    state.selectedStudent = student;

    if (els.modalAvatar) els.modalAvatar.textContent = getInitials(student.name);
    if (els.modalStudentName) els.modalStudentName.textContent = student.name;
    if (els.modalRollEmail) els.modalRollEmail.textContent = `Roll No: ${student.rollNumber} • ${student.email}`;
    if (els.modalAttendanceRate) els.modalAttendanceRate.textContent = `${student.attendancePercentage}%`;
    if (els.modalPresentCount) els.modalPresentCount.textContent = student.presentClasses;
    if (els.modalAbsentCount) els.modalAbsentCount.textContent = student.absentClasses;
    if (els.modalTotalClasses) els.modalTotalClasses.textContent = student.totalClasses;
    if (els.modalCheckInTime) els.modalCheckInTime.textContent = student.lastCheckIn;
    if (els.modalFaceStatus) els.modalFaceStatus.textContent = student.faceEnrolled ? 'Active & Calibrated' : 'Pending Enrollment';
    if (els.modalEmbeddingVector) els.modalEmbeddingVector.textContent = student.embeddingVector;

    // Update toggle active states inside modal
    if (els.modalBtnTogglePresent && els.modalBtnToggleAbsent) {
      if (student.status === 'present') {
        els.modalBtnTogglePresent.classList.add('btn-primary');
        els.modalBtnTogglePresent.classList.remove('btn-secondary');
        els.modalBtnToggleAbsent.classList.add('btn-secondary');
        els.modalBtnToggleAbsent.classList.remove('btn-primary');
      } else {
        els.modalBtnToggleAbsent.classList.add('btn-primary');
        els.modalBtnToggleAbsent.classList.remove('btn-secondary');
        els.modalBtnTogglePresent.classList.add('btn-secondary');
        els.modalBtnTogglePresent.classList.remove('btn-primary');
      }
    }
  }

  function closeStudentModal() {
    if (els.studentModalBackdrop) {
      els.studentModalBackdrop.classList.remove('show');
    }
    state.selectedStudent = null;
  }

  function showToast(message, type = 'success') {
    if (!els.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';

    let iconName = 'check-circle';
    if (type === 'danger') iconName = 'alert-circle';
    if (type === 'info') iconName = 'info';

    toast.innerHTML = `
      <div class="toast-icon ${type}">
        <i data-lucide="${iconName}"></i>
      </div>
      <div class="toast-message">${escapeHtml(message)}</div>
    `;

    els.toastContainer.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 200);
    }, 3200);
  }

  // -----------------------------------------------------------------------
  // 7. Utility Helpers
  // -----------------------------------------------------------------------
  function getInitials(name) {
    if (!name) return 'ST';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, (match) => {
      const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };
      return map[match];
    });
  }

  // Global methods for button handlers
  window.teacherClassroom = {
    handleManageStudents: () => {
      showToast('Navigating to Student Enrollment Manager...', 'info');
    },
    handleViewAttendance: () => {
      showToast('Opening Classroom Attendance History & Analytics...', 'info');
    },
    handleRetry: () => {
      state.currentViewMode = 'normal';
      const normalBtn = document.querySelector('.state-btn[data-state="normal"]');
      if (normalBtn) {
        els.stateBtns.forEach(b => b.classList.remove('active'));
        normalBtn.classList.add('active');
      }
      renderAll();
      showToast('Classroom data reloaded successfully', 'success');
    }
  };

  // Run initial setup
  init();
});
