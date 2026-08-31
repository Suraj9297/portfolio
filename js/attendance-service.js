/**
 * VisionAttend - Attendance Data Service Abstraction Layer
 * Handles classroom state, student records, dynamic statistical calculations,
 * and live recognition activity logs.
 */

class AttendanceService {
  constructor() {
    this.classroom = {
      id: 'dsa-501',
      name: 'DSA',
      subject: 'Data Structures & Algorithms',
      teacher: 'Dr. Arvind Sharma',
      section: 'Section A',
      semester: '5th Semester',
      joinCode: 'DSA5A24',
      academicYear: '2026-2027',
      room: 'Lab 402 - Vision Node Alpha'
    };

    // Initialize realistic student dataset (Total 60 students, Exactly 48 Present, 12 Absent = 80%)
    this.students = this._generateInitialStudents();

    this.activities = [
      {
        id: 'act-1',
        time: '09:45 AM',
        studentName: 'Rahul Kumar',
        rollNumber: '01',
        status: 'present',
        confidence: 98,
        source: 'Vision Node Alpha · Edge Camera #1',
        recognitionState: 'PRESENT'
      },
      {
        id: 'act-2',
        time: '09:43 AM',
        studentName: 'Priya Sharma',
        rollNumber: '03',
        status: 'present',
        confidence: 96,
        source: 'Vision Node Alpha · Edge Camera #2',
        recognitionState: 'PRESENT'
      },
      {
        id: 'act-3',
        time: '09:40 AM',
        studentName: 'Aman Singh',
        rollNumber: '02',
        status: 'absent',
        confidence: null,
        source: 'Manual Attendance Override',
        recognitionState: 'UNKNOWN'
      },
      {
        id: 'act-4',
        time: '09:39 AM',
        studentName: 'Divya Deshmukh',
        rollNumber: '10',
        status: 'present',
        confidence: 97,
        source: 'Vision Node Alpha · Edge Camera #1',
        recognitionState: 'PRESENT'
      },
      {
        id: 'act-5',
        time: '09:38 AM',
        studentName: 'Sneha Patel',
        rollNumber: '04',
        status: 'present',
        confidence: 97,
        source: 'Vision Node Alpha · Edge Camera #1',
        recognitionState: 'PRESENT'
      },
      {
        id: 'act-6',
        time: '09:36 AM',
        studentName: 'Kabir Das',
        rollNumber: '09',
        status: 'present',
        confidence: 99,
        source: 'Vision Node Alpha · Edge Camera #2',
        recognitionState: 'PRESENT'
      }
    ];
  }

  _generateInitialStudents() {
    // Exactly 12 absent out of 60 students (Roll 02, 07, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47)
    const rawData = [
      { name: 'Rahul Kumar', roll: '01', status: 'present', time: '09:42 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Aman Singh', roll: '02', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 28 },
      { name: 'Priya Sharma', roll: '03', status: 'present', time: '09:45 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Sneha Patel', roll: '04', status: 'present', time: '09:38 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Vikram Aditya', roll: '05', status: 'present', time: '09:40 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 35 },
      { name: 'Ananya Iyer', roll: '06', status: 'present', time: '09:41 AM', conf: 99, rec: 'PRESENT', total: 42, pres: 41 },
      { name: 'Rohan Gupta', roll: '07', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 30 },
      { name: 'Meera Nair', roll: '08', status: 'present', time: '09:43 AM', conf: 94, rec: 'PRESENT', total: 42, pres: 36 },
      { name: 'Kabir Das', roll: '09', status: 'present', time: '09:36 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Divya Deshmukh', roll: '10', status: 'present', time: '09:39 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Siddharth Rao', roll: '11', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 26 },
      { name: 'Neha Verma', roll: '12', status: 'present', time: '09:44 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Arjun Mehta', roll: '13', status: 'present', time: '09:37 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Tanvi Joshi', roll: '14', status: 'present', time: '09:41 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 36 },
      { name: 'Kunal Kapoor', roll: '15', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 29 },
      { name: 'Pooja Reddy', roll: '16', status: 'present', time: '09:46 AM', conf: 94, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Aditya Sen', roll: '17', status: 'present', time: '09:40 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Isha Choudhury', roll: '18', status: 'present', time: '09:35 AM', conf: 99, rec: 'PRESENT', total: 42, pres: 42 },
      { name: 'Manish Pandey', roll: '19', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 31 },
      { name: 'Riya Saxena', roll: '20', status: 'present', time: '09:42 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Harsh Vardhan', roll: '21', status: 'present', time: '09:39 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 35 },
      { name: 'Ankita Ghosh', roll: '22', status: 'present', time: '09:44 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Gaurav Kulkarni', roll: '23', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 27 },
      { name: 'Swati Mishra', roll: '24', status: 'present', time: '09:37 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Varun Bhatia', roll: '25', status: 'present', time: '09:41 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Shreya Roy', roll: '26', status: 'present', time: '09:45 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 41 },
      { name: 'Nikhil Mathur', roll: '27', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 32 },
      { name: 'Pallavi Rao', roll: '28', status: 'present', time: '09:38 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 36 },
      { name: 'Akash Chopra', roll: '29', status: 'present', time: '09:40 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Deepika Paul', roll: '30', status: 'present', time: '09:43 AM', conf: 99, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Abhishek Roy', roll: '31', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 28 },
      { name: 'Bhavna Menon', roll: '32', status: 'present', time: '09:36 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Chetan Bhagat', roll: '33', status: 'present', time: '09:42 AM', conf: 94, rec: 'PRESENT', total: 42, pres: 35 },
      { name: 'Dolly Rawat', roll: '34', status: 'present', time: '09:44 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Eeshan Trivedi', roll: '35', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 29 },
      { name: 'Farhan Akhtar', roll: '36', status: 'present', time: '09:39 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Geeta Phogat', roll: '37', status: 'present', time: '09:41 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 36 },
      { name: 'Hemant Soni', roll: '38', status: 'present', time: '09:37 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Indu Bala', roll: '39', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 30 },
      { name: 'Jatin Anand', roll: '40', status: 'present', time: '09:43 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Kavita Kaushik', roll: '41', status: 'present', time: '09:45 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 41 },
      { name: 'Lalit Modi', roll: '42', status: 'present', time: '09:38 AM', conf: 94, rec: 'PRESENT', total: 42, pres: 34 },
      { name: 'Mohit Chauhan', roll: '43', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 31 },
      { name: 'Naveen Jindal', roll: '44', status: 'present', time: '09:40 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Omkar Salunkhe', roll: '45', status: 'present', time: '09:36 AM', conf: 99, rec: 'PRESENT', total: 42, pres: 42 },
      { name: 'Prachi Desai', roll: '46', status: 'present', time: '09:42 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Qadir Khan', roll: '47', status: 'absent', time: '—', conf: null, rec: 'UNKNOWN', total: 42, pres: 28 },
      { name: 'Rajeev Shukla', roll: '48', status: 'present', time: '09:39 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 36 },
      { name: 'Sanya Malhotra', roll: '49', status: 'present', time: '09:44 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Tarun Tahiliani', roll: '50', status: 'present', time: '09:37 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Urvashi Rautela', roll: '51', status: 'present', time: '09:41 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Varun Dhawan', roll: '52', status: 'present', time: '09:39 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Wamiqa Gabbi', roll: '53', status: 'present', time: '09:45 AM', conf: 99, rec: 'PRESENT', total: 42, pres: 41 },
      { name: 'Yash Vardhan', roll: '54', status: 'present', time: '09:38 AM', conf: 95, rec: 'PRESENT', total: 42, pres: 35 },
      { name: 'Zoya Akhtar', roll: '55', status: 'present', time: '09:43 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 39 },
      { name: 'Aakash Ambani', roll: '56', status: 'present', time: '09:40 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 38 },
      { name: 'Bhuvam Bam', roll: '57', status: 'present', time: '09:36 AM', conf: 97, rec: 'PRESENT', total: 42, pres: 37 },
      { name: 'Chitra Tripathi', roll: '58', status: 'present', time: '09:42 AM', conf: 94, rec: 'PRESENT', total: 42, pres: 36 },
      { name: 'Devendra Fadnavis', roll: '59', status: 'present', time: '09:39 AM', conf: 98, rec: 'PRESENT', total: 42, pres: 40 },
      { name: 'Ekta Kapoor', roll: '60', status: 'present', time: '09:44 AM', conf: 96, rec: 'PRESENT', total: 42, pres: 39 }
    ];

    return rawData.map((item, idx) => {
      const emailName = item.name.toLowerCase().replace(/\s+/g, '.');
      const absentClasses = item.total - item.pres;
      const overallPercent = Math.round((item.pres / item.total) * 100);

      return {
        id: `std-${idx + 1}`,
        name: item.name,
        rollNumber: item.roll,
        email: `${emailName}@university.edu`,
        attendancePercentage: overallPercent,
        status: item.status, // 'present' or 'absent'
        checkInTime: item.time,
        confidence: item.conf,
        recognitionState: item.rec, // 'PRESENT', 'UNKNOWN', 'VERIFY'
        totalClasses: item.total,
        presentClasses: item.pres,
        absentClasses: absentClasses,
        faceEnrolled: true,
        lastCheckIn: item.status === 'present' ? `Today, ${item.time}` : 'Aug 27, 10:15 AM',
        embeddingVector: `512-D [v3.4.1-${item.roll}]`
      };
    });
  }

  getClassroom() {
    return {
      ...this.classroom,
      studentCount: this.students.length
    };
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

    // Search by student name or roll number
    if (search.trim()) {
      const query = search.toLowerCase().trim();
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.rollNumber.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query)
      );
    }

    // Filter by status (all, present, absent)
    if (filter === 'present') {
      filtered = filtered.filter(s => s.status === 'present');
    } else if (filter === 'absent') {
      filtered = filtered.filter(s => s.status === 'absent');
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'roll-asc':
          return parseInt(a.rollNumber, 10) - parseInt(b.rollNumber, 10);
        case 'roll-desc':
          return parseInt(b.rollNumber, 10) - parseInt(a.rollNumber, 10);
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'status-present':
          return (b.status === 'present' ? 1 : 0) - (a.status === 'present' ? 1 : 0);
        case 'status-absent':
          return (b.status === 'absent' ? 1 : 0) - (a.status === 'absent' ? 1 : 0);
        default:
          return 0;
      }
    });

    return filtered;
  }

  getStudentById(id) {
    return this.students.find(s => s.id === id) || null;
  }

  updateStudentStatus(studentId, newStatus) {
    const student = this.students.find(s => s.id === studentId);
    if (!student) return null;

    const previousStatus = student.status;
    if (previousStatus === newStatus) return { student, stats: this.getStats(), activity: null };

    student.status = newStatus;

    // Get current formatted time
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    if (newStatus === 'present') {
      student.checkInTime = timeString;
      student.confidence = student.confidence || 98;
      student.recognitionState = 'PRESENT';
      student.lastCheckIn = `Today, ${timeString}`;
      student.presentClasses += 1;
      if (student.absentClasses > 0) student.absentClasses -= 1;
    } else {
      student.checkInTime = '—';
      student.confidence = null;
      student.recognitionState = 'UNKNOWN';
      student.absentClasses += 1;
      if (student.presentClasses > 0) student.presentClasses -= 1;
    }

    student.attendancePercentage = Math.round((student.presentClasses / student.totalClasses) * 100);

    // Record dynamic activity event
    const newActivity = {
      id: `act-${Date.now()}`,
      time: timeString,
      studentName: student.name,
      rollNumber: student.rollNumber,
      status: newStatus,
      confidence: newStatus === 'present' ? (student.confidence || 98) : null,
      source: 'Teacher Manual Override',
      recognitionState: student.recognitionState
    };

    this.activities.unshift(newActivity);
    if (this.activities.length > 25) {
      this.activities.pop();
    }

    return {
      student,
      stats: this.getStats(),
      activity: newActivity
    };
  }

  getActivities() {
    return [...this.activities];
  }
}

window.attendanceService = new AttendanceService();
