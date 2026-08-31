/* ==========================================================
   VisionAttend - Classroom Management & QR Controller
   ========================================================== */

class ClassroomManager {
  constructor() {
    this.storage = window.vaStorage;
  }

  generateJoinCode(name, section) {
    const prefix = (name || 'CLS').substring(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
    const sec = (section || 'A').replace(/[^A-Z0-9]/gi, '').substring(0, 1).toUpperCase() || 'A';
    const randomSuffix = Math.floor(10 + Math.random() * 90);
    return `${prefix}${sec}${randomSuffix}`;
  }

  createClassroom(formData) {
    const joinCode = this.generateJoinCode(formData.code || formData.name, formData.section);
    const newClassroom = {
      id: `cls-${Date.now()}`,
      name: formData.name,
      code: formData.code || formData.name.substring(0, 4).toUpperCase(),
      subjectCode: formData.subjectCode || 'CS101',
      section: formData.section || 'Section A',
      semester: formData.semester || '5th Semester',
      joinCode: joinCode,
      teacherId: 'tch-1',
      teacherName: 'Dr. Aris Thorne',
      schedule: formData.schedule || 'Mon, Wed • 10:00 AM - 11:30 AM',
      room: formData.room || 'Hall 301',
      studentCount: 0,
      attendanceRate: 0,
      createdAt: new Date().toISOString()
    };

    this.storage.addClassroom(newClassroom);
    return newClassroom;
  }

  joinClassroom(joinCode, student) {
    const classrooms = this.storage.getClassrooms();
    const classroom = classrooms.find(c => c.joinCode.toUpperCase() === joinCode.trim().toUpperCase());

    if (!classroom) {
      return { success: false, message: "Invalid classroom join code. Please check and try again." };
    }

    // Add student to classroom count
    classroom.studentCount = (classroom.studentCount || 0) + 1;
    localStorage.setItem('va_classrooms', JSON.stringify(classrooms));

    return { success: true, classroom };
  }

  renderQRCodeCanvas(canvasId, text) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const size = canvas.width || 200;
    
    // Draw high-tech QR code matrix placeholder with visual aesthetics
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Outer framing
    ctx.fillStyle = '#070B14';
    const blockSize = Math.floor(size / 21);

    // Draw position detection patterns (3 corners)
    this.drawQRPattern(ctx, 2 * blockSize, 2 * blockSize, 6 * blockSize);
    this.drawQRPattern(ctx, size - 8 * blockSize, 2 * blockSize, 6 * blockSize);
    this.drawQRPattern(ctx, 2 * blockSize, size - 8 * blockSize, 6 * blockSize);

    // Draw pseudorandom data blocks based on string hash
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash |= 0;
    }

    ctx.fillStyle = '#070B14';
    for (let r = 0; r < 21; r++) {
      for (let c = 0; c < 21; c++) {
        // Skip corner detection zones
        if ((r < 8 && c < 8) || (r < 8 && c > 12) || (r > 12 && c < 8)) continue;
        
        const bit = Math.abs(Math.sin((r * 21 + c) * hash)) > 0.45;
        if (bit) {
          ctx.fillRect(c * blockSize, r * blockSize, blockSize - 1, blockSize - 1);
        }
      }
    }

    // Center VisionAttend logo badge in QR
    const centerSize = 4 * blockSize;
    const centerOffset = (size - centerSize) / 2;
    ctx.fillStyle = '#6366F1';
    ctx.beginPath();
    ctx.roundRect(centerOffset, centerOffset, centerSize, centerSize, 4);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${blockSize * 2}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VA', size / 2, size / 2);
  }

  drawQRPattern(ctx, x, y, size) {
    ctx.fillStyle = '#070B14';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + size * 0.16, y + size * 0.16, size * 0.68, size * 0.68);
    ctx.fillStyle = '#6366F1';
    ctx.fillRect(x + size * 0.33, y + size * 0.33, size * 0.34, size * 0.34);
  }
}

window.classroomManager = new ClassroomManager();
