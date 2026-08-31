/* ==========================================================
   VisionAttend - Attendance Management & Ledger Module
   ========================================================== */

class AttendanceController {
  constructor() {
    this.storage = window.vaStorage;
    this.students = this.storage.getStudents('dsa');
  }

  getStats() {
    const totalStrength = this.students.length;
    const present = this.students.filter(s => s.status === 'present').length;
    const absent = this.students.filter(s => s.status === 'absent').length;
    const attendancePercentage = totalStrength > 0 ? Math.round((present / totalStrength) * 100) : 0;

    return {
      totalStrength,
      present,
      absent,
      attendancePercentage
    };
  }

  getStudents(params = {}) {
    const { search = '', filter = 'all', sortBy = 'roll-asc' } = params;
    let filtered = [...this.students];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    }

    if (filter === 'present') {
      filtered = filtered.filter(s => s.status === 'present');
    } else if (filter === 'absent') {
      filtered = filtered.filter(s => s.status === 'absent');
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'roll-asc':
          return a.rollNumber.localeCompare(b.rollNumber, undefined, { numeric: true });
        case 'roll-desc':
          return b.rollNumber.localeCompare(a.rollNumber, undefined, { numeric: true });
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'conf-desc':
          return (b.confidence || 0) - (a.confidence || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }

  toggleStudentStatus(studentId, newStatus) {
    const student = this.students.find(s => s.id === studentId);
    if (!student) return null;

    student.status = newStatus;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    if (newStatus === 'present') {
      student.checkInTime = timeStr;
      student.confidence = student.confidence || 98;
      student.recognitionState = 'PRESENT';
      student.presentClasses = (student.presentClasses || 0) + 1;
      if (student.absentClasses > 0) student.absentClasses -= 1;
    } else {
      student.checkInTime = '—';
      student.confidence = null;
      student.recognitionState = 'UNKNOWN';
      student.absentClasses = (student.absentClasses || 0) + 1;
      if (student.presentClasses > 0) student.presentClasses -= 1;
    }

    student.attendancePercentage = Math.round((student.presentClasses / (student.totalClasses || 42)) * 100);
    this.storage.saveStudents(this.students);

    // Record activity log
    const log = {
      id: `act-${Date.now()}`,
      time: timeStr,
      studentName: student.name,
      rollNumber: student.rollNumber,
      status: newStatus,
      confidence: student.confidence,
      recognitionState: student.recognitionState
    };
    this.storage.addActivityLog(log);

    return { student, stats: this.getStats(), log };
  }

  exportCSV(classroomName = "DSA_Section_A") {
    const headers = ["Roll Number", "Student Name", "Email", "Status", "Check-in Time", "Confidence", "Recognition State", "Semester Attendance %"];
    const rows = this.students.map(s => [
      `"${s.rollNumber}"`,
      `"${s.name}"`,
      `"${s.email}"`,
      `"${s.status.toUpperCase()}"`,
      `"${s.checkInTime}"`,
      `"${s.confidence ? s.confidence + '%' : 'N/A'}"`,
      `"${s.recognitionState}"`,
      `"${s.attendancePercentage}%"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `VisionAttend_${classroomName}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

window.attendanceController = new AttendanceController();
