import { Request, Response } from 'express';
import { Attendance } from '../models/Attendance';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';

// Seeded division-wise rosters (Divisions A, B, C) per department
const divisionRosters: Record<string, Record<string, Array<{ usn: string; name: string }>>> = {
  ISE: {
    A: [
      { usn: '1EN21IS045', name: 'Rahul Sharma' },
      { usn: '1EN21IS046', name: 'Ananya Rao' },
      { usn: '1EN21IS047', name: 'Varun Nair' },
      { usn: '1EN21IS048', name: 'Pooja Kulkarni' },
      { usn: '1EN21IS049', name: 'Siddharth Patil' },
      { usn: '1EN21IS050', name: 'Sneha Deshmukh' },
    ],
    B: [
      { usn: '1EN21IS061', name: 'Karthik Gowda' },
      { usn: '1EN21IS062', name: 'Meghana Joshi' },
      { usn: '1EN21IS063', name: 'Rohan Shetty' },
      { usn: '1EN21IS064', name: 'Divya Hegde' },
      { usn: '1EN21IS065', name: 'Nikhil Kamat' },
      { usn: '1EN21IS066', name: 'Aishwarya Desai' },
    ],
    C: [
      { usn: '1EN21IS081', name: 'Pranav Kulkarni' },
      { usn: '1EN21IS082', name: 'Shruti Bhat' },
      { usn: '1EN21IS083', name: 'Aditya Angadi' },
      { usn: '1EN21IS084', name: 'Nandini Biradar' },
      { usn: '1EN21IS085', name: 'Akash Meti' },
      { usn: '1EN21IS086', name: 'Kavya Nadagouda' },
    ],
  },
  CSE: {
    A: [
      { usn: '1EN21CS001', name: 'Aarav Joshi' },
      { usn: '1EN21CS002', name: 'Bhavana Patil' },
      { usn: '1EN21CS003', name: 'Chetan Kulkarni' },
      { usn: '1EN21CS004', name: 'Deepika Rao' },
    ],
    B: [
      { usn: '1EN21CS041', name: 'Eshwar Naik' },
      { usn: '1EN21CS042', name: 'Farhan Khan' },
      { usn: '1EN21CS043', name: 'Gayatri Desai' },
      { usn: '1EN21CS044', name: 'Harish Gowda' },
    ],
    C: [
      { usn: '1EN21CS081', name: 'Ishaan Verma' },
      { usn: '1EN21CS082', name: 'Jhanvi Shetty' },
      { usn: '1EN21CS083', name: 'Kiran Angadi' },
      { usn: '1EN21CS084', name: 'Lavanya Bhat' },
    ],
  },
};

export const getClassRoster = async (req: Request, res: Response) => {
  try {
    const department = ((req.query.department as string) || 'ISE').toUpperCase();
    const section = ((req.query.section as string) || 'A').toUpperCase();

    const deptRosters = divisionRosters[department];
    if (deptRosters && deptRosters[section]) {
      return sendSuccess(res, deptRosters[section], `Roster retrieved for ${department} Division ${section}`);
    }

    // Dynamic fallback roster for other branches (ECE, EEE, ME, CV)
    const code = department.slice(0, 2);
    const offset = section === 'A' ? 1 : section === 'B' ? 41 : 81;
    const generated = [
      { usn: `1EN21${code}0${offset}`, name: `Student ${section}-1 (${department})` },
      { usn: `1EN21${code}0${offset + 1}`, name: `Student ${section}-2 (${department})` },
      { usn: `1EN21${code}0${offset + 2}`, name: `Student ${section}-3 (${department})` },
      { usn: `1EN21${code}0${offset + 3}`, name: `Student ${section}-4 (${department})` },
    ];
    return sendSuccess(res, generated, `Roster retrieved for ${department} Division ${section}`);
  } catch (error: any) {
    return sendError(res, 'Failed to fetch class roster: ' + error.message, 500);
  }
};

export const getStudentAttendanceSummary = async (req: Request, res: Response) => {
  try {
    const studentUsn = ((req.query.usn as string) || req.user?.usn || '1EN21IS045').toUpperCase();

    // Baseline 6th Sem ISE subjects
    const baseSubjects = [
      { code: '21IS61', name: 'Software Architecture & Design Patterns', attended: 42, total: 48, faculty: 'Dr. S. M. Patil' },
      { code: '21IS62', name: 'Full Stack & Cloud Native Web Systems', attended: 44, total: 48, faculty: 'Prof. Ananya Rao' },
      { code: '21IS63', name: 'AI & Deep Learning Applications', attended: 39, total: 45, faculty: 'Dr. B. N. Radhika' },
      { code: '21IS64', name: 'Cryptography & Network Security', attended: 26, total: 38, faculty: 'Dr. R. Ramanathan' },
      { code: '21IS65', name: 'Big Data & Distributed Analytics', attended: 40, total: 48, faculty: 'Dr. K. S. Venkatesh' },
      { code: '21ISL66', name: 'Cloud & DevOps Laboratory', attended: 22, total: 24, faculty: 'Prof. Ananya Rao' },
    ];

    // Fetch real marked attendance records from DB / memoryStore
    let markedRecords: any[] = [];
    if (isUsingMemoryStore) {
      markedRecords = memoryStore.attendance.filter(
        (a) => a.studentUsn?.toUpperCase() === studentUsn
      );
    } else {
      markedRecords = await Attendance.find({ studentUsn }).sort({ createdAt: -1 }).lean();
    }

    // Aggregate marked records into subjects
    const subjectMap = new Map(baseSubjects.map((s) => [s.code, { ...s }]));
    for (const rec of markedRecords) {
      const existing = subjectMap.get(rec.subjectCode);
      if (existing) {
        existing.total += 1;
        if (rec.status === 'present') existing.attended += 1;
      } else {
        subjectMap.set(rec.subjectCode, {
          code: rec.subjectCode,
          name: rec.subjectName || rec.subjectCode,
          attended: rec.status === 'present' ? 1 : 0,
          total: 1,
          faculty: rec.facultyName || 'Course Faculty',
        });
      }
    }

    const subjectsSummary = Array.from(subjectMap.values()).map((sub) => {
      const percentage = Number(((sub.attended / sub.total) * 100).toFixed(1));
      let classesNeededFor75 = 0;
      let classesCanBunk = 0;

      if (percentage < 75) {
        classesNeededFor75 = Math.max(0, Math.ceil(3 * sub.total - 4 * sub.attended));
      } else {
        classesCanBunk = Math.max(0, Math.floor(sub.attended / 0.75 - sub.total));
      }

      return {
        ...sub,
        percentage,
        isWarning: percentage < 75,
        classesNeededFor75,
        classesCanBunk,
        status: percentage >= 85 ? 'Excellent' : percentage >= 75 ? 'Good' : 'Critical Warning',
      };
    });

    const totalClassesHeld = subjectsSummary.reduce((acc, s) => acc + s.total, 0);
    const totalClassesAttended = subjectsSummary.reduce((acc, s) => acc + s.attended, 0);
    const overallPercentage = Number(((totalClassesAttended / totalClassesHeld) * 100).toFixed(1));
    const criticalSubjects = subjectsSummary.filter((s) => s.isWarning);

    return sendSuccess(res, {
      studentUsn,
      overall: {
        totalHeld: totalClassesHeld,
        totalAttended: totalClassesAttended,
        percentage: overallPercentage,
        status: overallPercentage >= 75 ? 'Eligible for SEE Examinations' : 'Attendance Shortage',
      },
      criticalSubjectsCount: criticalSubjects.length,
      warningMessage:
        criticalSubjects.length > 0
          ? `Warning: You have ${criticalSubjects.length} subject(s) with attendance below mandatory 75% threshold.`
          : 'Great job! Your attendance is well above the minimum university requirements.',
      subjects: subjectsSummary,
      recentMarkedRecords: markedRecords.slice(-10).reverse(),
    });
  } catch (error: any) {
    return sendError(res, 'Failed to fetch attendance summary: ' + error.message, 500);
  }
};

export const markBatchAttendance = async (req: Request, res: Response) => {
  try {
    const { department, semester, section, subjectCode, subjectName, date, records } = req.body;

    if (!department || !semester || !subjectCode || !date || !records || !Array.isArray(records)) {
      return sendError(res, 'Department, semester, subject, date, and attendance records are required.', 400);
    }

    const facultyEmail = req.user?.email || 'faculty@edunexus.demo';
    const facultyName = req.user?.name || 'Faculty Member';

    if (isUsingMemoryStore) {
      records.forEach((rec: { studentUsn: string; studentName: string; status: 'present' | 'absent' }) => {
        const existingIdx = memoryStore.attendance.findIndex(
          (a) =>
            a.studentUsn === rec.studentUsn &&
            a.subjectCode === subjectCode &&
            a.date === date &&
            a.section === (section || 'A')
        );

        const newRec = {
          _id: 'att_' + Date.now() + '_' + Math.random(),
          studentUsn: rec.studentUsn,
          studentName: rec.studentName,
          subjectCode,
          subjectName,
          department: department.toUpperCase(),
          semester: Number(semester),
          section: (section || 'A').toUpperCase(),
          date,
          status: rec.status,
          facultyEmail,
          facultyName,
          createdAt: new Date(),
        };

        if (existingIdx !== -1) {
          memoryStore.attendance[existingIdx] = newRec;
        } else {
          memoryStore.attendance.push(newRec);
        }
      });

      return sendSuccess(
        res,
        { markedCount: records.length, department: department.toUpperCase(), section: (section || 'A').toUpperCase() },
        `Attendance marked for ${department.toUpperCase()} Div ${section || 'A'}`
      );
    }

    const bulkOps = records.map((rec: { studentUsn: string; studentName: string; status: 'present' | 'absent' }) => ({
      updateOne: {
        filter: { studentUsn: rec.studentUsn, subjectCode, date },
        update: {
          $set: {
            studentName: rec.studentName,
            subjectName,
            department: department.toUpperCase(),
            semester: Number(semester),
            section: (section || 'A').toUpperCase(),
            status: rec.status,
            facultyEmail,
            facultyName,
          },
        },
        upsert: true,
      },
    }));

    await Attendance.bulkWrite(bulkOps);
    return sendSuccess(
      res,
      { markedCount: records.length, department: department.toUpperCase(), section: (section || 'A').toUpperCase() },
      'Attendance marked successfully'
    );
  } catch (error: any) {
    return sendError(res, 'Failed to mark attendance: ' + error.message, 500);
  }
};
