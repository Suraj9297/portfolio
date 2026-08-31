/* ==========================================================
   VisionAttend - Unified Mock Database & LocalStorage Seed
   ========================================================== */

const INITIAL_TEACHER = {
  id: "tch-1",
  name: "Dr. Aris Thorne",
  email: "aris.thorne@university.edu",
  department: "Computer Science & AI",
  role: "teacher",
  avatar: "AT"
};

const INITIAL_STUDENT = {
  id: "std-1",
  name: "Aarav Sharma",
  rollNumber: "CS21B001",
  email: "aarav.sharma@university.edu",
  role: "student",
  semester: "5th Semester",
  department: "Computer Science",
  faceEnrolled: true,
  embeddingVersion: "v3.4.1 (512-D MobileFaceNet)",
  avatar: "AS",
  overallAttendance: 88
};

const INITIAL_CLASSROOMS = [
  {
    id: "cls-dsa",
    name: "Data Structures & Algorithms",
    code: "DSA",
    subjectCode: "CS301",
    section: "Section A",
    semester: "5th Semester",
    joinCode: "DSA5A24",
    teacherId: "tch-1",
    teacherName: "Dr. Aris Thorne",
    schedule: "Mon, Wed, Fri • 09:30 AM - 10:30 AM",
    room: "Lab 402 - AI Complex",
    studentCount: 60,
    attendanceRate: 80
  },
  {
    id: "cls-cv",
    name: "Computer Vision & Deep Learning",
    code: "CV",
    subjectCode: "AI402",
    section: "Section B",
    semester: "7th Semester",
    joinCode: "CV7B99",
    teacherId: "tch-1",
    teacherName: "Dr. Aris Thorne",
    schedule: "Tue, Thu • 11:00 AM - 12:30 PM",
    room: "Vision Research Lab 101",
    studentCount: 45,
    attendanceRate: 91
  },
  {
    id: "cls-os",
    name: "Operating Systems & Kernels",
    code: "OS",
    subjectCode: "CS304",
    section: "Section A",
    semester: "5th Semester",
    joinCode: "OS5A12",
    teacherId: "tch-1",
    teacherName: "Dr. Aris Thorne",
    schedule: "Mon, Wed • 02:00 PM - 03:30 PM",
    room: "Hall B - CS Block",
    studentCount: 58,
    attendanceRate: 76
  },
  {
    id: "cls-cn",
    name: "Computer Networks & Security",
    code: "CN",
    subjectCode: "CS306",
    section: "Section C",
    semester: "5th Semester",
    joinCode: "CN5C88",
    teacherId: "tch-1",
    teacherName: "Dr. Aris Thorne",
    schedule: "Thu, Fri • 03:30 PM - 05:00 PM",
    room: "Room 204",
    studentCount: 52,
    attendanceRate: 84
  }
];

const STUDENT_NAMES = [
  "Aarav Sharma", "Priya Patel", "Rohan Gupta", "Ananya Verma", "Vikram Rao",
  "Neha Singh", "Aditya Mishra", "Sneha Roy", "Kabir Sen", "Pooja Hegde",
  "Arjun Kapoor", "Meera Nair", "Devansh Joshi", "Rhea Pillai", "Karan Johar",
  "Ishaan Khatter", "Diya Mirza", "Ayushmann Khurrana", "Tanvi Shah", "Manish Malhotra",
  "Zara Sheikh", "Farhan Akhtar", "Bhavna Pandey", "Gaurav Gera", "Harshvardhan Kapoor",
  "Juhi Chawla", "Kunal Kemmu", "Lavanya Tripathi", "Madhavan R", "Nandita Das",
  "Ojas Rawat", "Payal Ghosh", "Qasim Ali", "Riddhima Kapoor", "Siddharth Roy",
  "Tara Sutaria", "Uday Chopra", "Vedika Kumar", "Waqar Younis", "Xavier Dsouza",
  "Yami Gautam", "Zubeen Garg", "Aman Gupta", "Binod Pradhan", "Chetan Bhagat",
  "Dhruv Rathee", "Esha Deol", "Fahadh Faasil", "Geeta Phogat", "Hemant Soni",
  "Indu Bala", "Jatin Anand", "Kavita Kaushik", "Lalit Modi", "Mohit Chauhan",
  "Naveen Jindal", "Omkar Salunkhe", "Prachi Desai", "Qadir Khan", "Rajeev Shukla"
];

function generateStudentsList() {
  return STUDENT_NAMES.map((name, idx) => {
    const rollNum = (idx + 1).toString().padStart(2, '0');
    const roll = `CS21B0${rollNum}`;
    const email = `${name.toLowerCase().replace(/\s+/g, '.')}@university.edu`;
    const isPresentDefault = idx % 5 !== 0; // ~80% present
    const conf = isPresentDefault ? Math.floor(94 + Math.random() * 6) : null;
    const time = isPresentDefault ? `09:${String(30 + (idx % 25)).padStart(2, '0')} AM` : '—';
    const totalClasses = 42;
    const presClasses = isPresentDefault ? 35 + (idx % 7) : 28 + (idx % 6);
    const overallPercent = Math.round((presClasses / totalClasses) * 100);

    return {
      id: `std-${idx + 1}`,
      name: name,
      rollNumber: roll,
      email: email,
      status: isPresentDefault ? 'present' : 'absent',
      checkInTime: time,
      confidence: conf,
      recognitionState: isPresentDefault ? 'PRESENT' : 'UNKNOWN',
      totalClasses: totalClasses,
      presentClasses: presClasses,
      absentClasses: totalClasses - presClasses,
      attendancePercentage: overallPercent,
      faceEnrolled: true,
      embeddingVector: `512-D [v3.4.1-${roll}]`,
      avatar: name.split(' ').map(n => n[0]).join('')
    };
  });
}

// Storage Initialization
class StorageManager {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem('va_user')) {
      localStorage.setItem('va_user', JSON.stringify(INITIAL_TEACHER));
    }
    if (!localStorage.getItem('va_classrooms')) {
      localStorage.setItem('va_classrooms', JSON.stringify(INITIAL_CLASSROOMS));
    }
    if (!localStorage.getItem('va_students_dsa')) {
      localStorage.setItem('va_students_dsa', JSON.stringify(generateStudentsList()));
    }
    if (!localStorage.getItem('va_activity_logs')) {
      const initialLogs = [
        { id: 'log-1', time: '09:48 AM', studentName: 'Priya Patel', rollNumber: 'CS21B002', status: 'present', confidence: 99, recognitionState: 'PRESENT' },
        { id: 'log-2', time: '09:45 AM', studentName: 'Aarav Sharma', rollNumber: 'CS21B001', status: 'present', confidence: 98, recognitionState: 'PRESENT' },
        { id: 'log-3', time: '09:42 AM', studentName: 'Rohan Gupta', rollNumber: 'CS21B003', status: 'present', confidence: 96, recognitionState: 'PRESENT' },
        { id: 'log-4', time: '09:39 AM', studentName: 'Ananya Verma', rollNumber: 'CS21B004', status: 'present', confidence: 97, recognitionState: 'PRESENT' }
      ];
      localStorage.setItem('va_activity_logs', JSON.stringify(initialLogs));
    }
  }

  getUser() {
    return JSON.parse(localStorage.getItem('va_user') || JSON.stringify(INITIAL_TEACHER));
  }

  setUser(user) {
    localStorage.setItem('va_user', JSON.stringify(user));
  }

  switchRole(role) {
    if (role === 'teacher') {
      this.setUser(INITIAL_TEACHER);
    } else {
      this.setUser(INITIAL_STUDENT);
    }
  }

  getClassrooms() {
    return JSON.parse(localStorage.getItem('va_classrooms') || '[]');
  }

  addClassroom(newClassroom) {
    const classrooms = this.getClassrooms();
    classrooms.unshift(newClassroom);
    localStorage.setItem('va_classrooms', JSON.stringify(classrooms));
    return classrooms;
  }

  getStudents(classroomCode = 'dsa') {
    return JSON.parse(localStorage.getItem('va_students_dsa') || '[]');
  }

  saveStudents(students) {
    localStorage.setItem('va_students_dsa', JSON.stringify(students));
  }

  getActivityLogs() {
    return JSON.parse(localStorage.getItem('va_activity_logs') || '[]');
  }

  addActivityLog(log) {
    const logs = this.getActivityLogs();
    logs.unshift(log);
    if (logs.length > 50) logs.pop();
    localStorage.setItem('va_activity_logs', JSON.stringify(logs));
  }
}

window.vaStorage = new StorageManager();
