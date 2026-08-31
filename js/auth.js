/* ==========================================================
   VisionAttend - Auth & Session Management Module
   ========================================================== */

class AuthManager {
  constructor() {
    this.currentUser = window.vaStorage ? window.vaStorage.getUser() : null;
  }

  getCurrentUser() {
    if (!this.currentUser && window.vaStorage) {
      this.currentUser = window.vaStorage.getUser();
    }
    return this.currentUser;
  }

  isTeacher() {
    const user = this.getCurrentUser();
    return user && user.role === 'teacher';
  }

  isStudent() {
    const user = this.getCurrentUser();
    return user && user.role === 'student';
  }

  login(email, password, role = 'teacher') {
    if (role === 'teacher') {
      const teacher = {
        id: "tch-1",
        name: "Dr. Aris Thorne",
        email: email || "aris.thorne@university.edu",
        department: "Computer Science & AI",
        role: "teacher",
        avatar: "AT"
      };
      window.vaStorage.setUser(teacher);
      window.location.href = "teacher-dashboard.html";
    } else {
      const student = {
        id: "std-1",
        name: "Aarav Sharma",
        rollNumber: "CS21B001",
        email: email || "aarav.sharma@university.edu",
        role: "student",
        semester: "5th Semester",
        department: "Computer Science",
        faceEnrolled: true,
        embeddingVersion: "v3.4.1 (512-D MobileFaceNet)",
        avatar: "AS",
        overallAttendance: 88
      };
      window.vaStorage.setUser(student);
      window.location.href = "student-dashboard.html";
    }
  }

  logout() {
    localStorage.removeItem('va_user');
    window.location.href = "login.html";
  }

  switchRole(targetRole) {
    window.vaStorage.switchRole(targetRole);
    if (targetRole === 'teacher') {
      window.location.href = "teacher-dashboard.html";
    } else {
      window.location.href = "student-dashboard.html";
    }
  }

  showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle';
    if (type === 'warning') iconName = 'alert-triangle';
    if (type === 'error') iconName = 'alert-octagon';

    toast.innerHTML = `
      <i data-lucide="${iconName}" style="width: 18px; height: 18px; flex-shrink: 0;"></i>
      <span style="flex: 1;">${message}</span>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
}

window.authManager = new AuthManager();
