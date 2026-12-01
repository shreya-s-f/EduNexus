import { Request, Response } from 'express';
import { Timetable } from '../models/Timetable';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';

const buildDefaultTimetable = (department = 'ISE', semester = 6, section = 'A') => [
  {
    day: 'Monday',
    department,
    semester,
    section,
    slots: [
      { periodNumber: 1, startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: `LH-20${section === 'A' ? '4' : section === 'B' ? '5' : '6'}`, type: 'Lecture' },
      { periodNumber: 2, startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: `LH-20${section === 'A' ? '4' : section === 'B' ? '5' : '6'}`, type: 'Lecture' },
      { periodNumber: 3, startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21ISL66', subjectName: 'Cloud & DevOps Laboratory', facultyName: 'Prof. Ananya Rao & Dr. S. M. Patil', roomNumber: 'Lab-4 (ISE Cloud Rig)', type: 'Lab' },
      { periodNumber: 4, startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', facultyName: 'Dr. B. N. Radhika', roomNumber: `LH-20${section === 'A' ? '4' : section === 'B' ? '5' : '6'}`, type: 'Lecture' },
      { periodNumber: 5, startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', facultyName: 'Dr. R. Ramanathan', roomNumber: `LH-20${section === 'A' ? '4' : section === 'B' ? '5' : '6'}`, type: 'Lecture' },
    ],
  },
  {
    day: 'Tuesday',
    department,
    semester,
    section,
    slots: [
      { periodNumber: 1, startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 2, startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 3, startTime: '11:15 AM', endTime: '12:15 PM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 4, startTime: '12:15 PM', endTime: '01:15 PM', subjectCode: '21IS62', subjectName: 'Cloud Native Systems (Tutorial)', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Tutorial' },
      { periodNumber: 5, startTime: '02:00 PM', endTime: '04:00 PM', subjectCode: '21ISL67', subjectName: 'Deep Learning Modeling Lab', facultyName: 'Dr. B. N. Radhika', roomNumber: 'Lab-3 (GPU Rig)', type: 'Lab' },
    ],
  },
  {
    day: 'Wednesday',
    department,
    semester,
    section,
    slots: [
      { periodNumber: 1, startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 2, startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 3, startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21ISMP68', subjectName: 'Mini Project Phase-II & Seminar Review', facultyName: 'Dr. S. M. Patil', roomNumber: 'Lab-4', type: 'Lab' },
      { periodNumber: 4, startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 5, startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
    ],
  },
  {
    day: 'Thursday',
    department,
    semester,
    section,
    slots: [
      { periodNumber: 1, startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 2, startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 3, startTime: '11:15 AM', endTime: '12:15 PM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security (Tutorial)', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Tutorial' },
      { periodNumber: 4, startTime: '12:15 PM', endTime: '01:15 PM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 5, startTime: '02:00 PM', endTime: '04:00 PM', subjectCode: '21ISL66', subjectName: 'Cloud & DevOps Laboratory (Batch B)', facultyName: 'Prof. Ananya Rao', roomNumber: 'Lab-4', type: 'Lab' },
    ],
  },
  {
    day: 'Friday',
    department,
    semester,
    section,
    slots: [
      { periodNumber: 1, startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 2, startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 3, startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS63', subjectName: 'Deep Learning PyTorch Workshop', facultyName: 'Dr. B. N. Radhika', roomNumber: 'Lab-3', type: 'Tutorial' },
      { periodNumber: 4, startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
      { periodNumber: 5, startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
    ],
  },
  {
    day: 'Saturday',
    department,
    semester,
    section,
    slots: [
      { periodNumber: 1, startTime: '09:00 AM', endTime: '11:00 AM', subjectCode: '21IS69', subjectName: 'Industry Placement Readiness & Technical Mock Interviews', facultyName: 'Prof. Sandeep Hegde', roomNumber: 'Seminar Hall-1', type: 'Tutorial' },
      { periodNumber: 2, startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS70', subjectName: 'Hackathon Studio & Open Source Incubation', facultyName: 'Dr. S. M. Patil', roomNumber: 'BEC Incubation Center', type: 'Lab' },
    ],
  },
];

export const getWeeklyTimetable = async (req: Request, res: Response) => {
  try {
    const department = ((req.query.department as string) || 'ISE').toUpperCase();
    const semester = Number(req.query.semester || 6);
    const section = ((req.query.section as string) || 'A').toUpperCase();

    if (isUsingMemoryStore) {
      let records = memoryStore.timetables.filter(
        (t) => t.department === department && t.semester === semester && t.section === section
      );
      if (records.length === 0) {
        const seeded = buildDefaultTimetable(department, semester, section);
        memoryStore.timetables.push(...seeded);
        records = seeded;
      }
      return sendSuccess(res, records, 'Timetable retrieved');
    }

    const records = await Timetable.find({ department, semester, section });
    if (records.length > 0) {
      return sendSuccess(res, records, 'Timetable retrieved');
    }

    return sendSuccess(res, buildDefaultTimetable(department, semester, section), 'Default weekly timetable retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch timetable: ' + error.message, 500);
  }
};

export const updateTimetableSlot = async (req: Request, res: Response) => {
  try {
    const {
      department = 'ISE',
      semester = 6,
      section = 'A',
      day,
      slotIndex,
      startTime,
      endTime,
      subjectCode,
      subjectName,
      facultyName,
      roomNumber,
      type,
    } = req.body;

    if (!day || slotIndex === undefined || !subjectCode || !subjectName) {
      return sendError(res, 'Day, slot index, subject code, and subject name are required.', 400);
    }

    const dept = department.toUpperCase();
    const sec = section.toUpperCase();
    const sem = Number(semester);
    const updatedBy = req.user?.name || 'Faculty Member';

    if (isUsingMemoryStore) {
      let records = memoryStore.timetables.filter(
        (t) => t.department === dept && t.semester === sem && t.section === sec
      );
      if (records.length === 0) {
        const seeded = buildDefaultTimetable(dept, sem, sec);
        memoryStore.timetables.push(...seeded);
        records = seeded;
      }

      const dayRecord = records.find((d) => d.day.toLowerCase() === day.toLowerCase());
      if (!dayRecord || !dayRecord.slots[slotIndex]) {
        return sendError(res, 'Timetable slot not found', 404);
      }

      dayRecord.slots[slotIndex] = {
        ...dayRecord.slots[slotIndex],
        startTime: startTime || dayRecord.slots[slotIndex].startTime,
        endTime: endTime || dayRecord.slots[slotIndex].endTime,
        subjectCode,
        subjectName,
        facultyName: facultyName || dayRecord.slots[slotIndex].facultyName,
        roomNumber: roomNumber || dayRecord.slots[slotIndex].roomNumber,
        type: type || dayRecord.slots[slotIndex].type,
        updatedBy,
        updatedAt: new Date().toISOString(),
      };

      // Notify students of timetable change
      memoryStore.notifications.unshift({
        _id: 'notif_' + Date.now(),
        type: 'TIMETABLE_UPDATE',
        title: `Timetable Updated (${dept} Sem ${sem} Div ${sec})`,
        message: `${updatedBy} updated ${day}'s ${dayRecord.slots[slotIndex].startTime} slot to ${subjectName} (${subjectCode}) in ${dayRecord.slots[slotIndex].roomNumber}.`,
        department: dept,
        section: sec,
        createdBy: updatedBy,
        createdAt: new Date().toISOString(),
      });

      return sendSuccess(res, dayRecord, 'Timetable updated & students notified');
    }

    const dayDoc = await Timetable.findOne({ department: dept, semester: sem, section: sec, day });
    if (dayDoc && dayDoc.slots[slotIndex]) {
      dayDoc.slots[slotIndex] = {
        ...dayDoc.slots[slotIndex],
        startTime: startTime || dayDoc.slots[slotIndex].startTime,
        endTime: endTime || dayDoc.slots[slotIndex].endTime,
        subjectCode,
        subjectName,
        facultyName: facultyName || dayDoc.slots[slotIndex].facultyName,
        roomNumber: roomNumber || dayDoc.slots[slotIndex].roomNumber,
        type: type || dayDoc.slots[slotIndex].type,
      };
      await dayDoc.save();
    }

    return sendSuccess(res, dayDoc, 'Timetable updated & students notified');
  } catch (error: any) {
    return sendError(res, 'Failed to update timetable: ' + error.message, 500);
  }
};

export const getTimetableNotifications = async (req: Request, res: Response) => {
  try {
    if (isUsingMemoryStore) {
      const notifs = memoryStore.notifications.filter((n) => n.type === 'TIMETABLE_UPDATE');
      return sendSuccess(res, notifs, 'Timetable notifications retrieved');
    }
    return sendSuccess(res, [], 'Timetable notifications retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch notifications: ' + error.message, 500);
  }
};

export const getTodaySchedule = async (req: Request, res: Response) => {
  try {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDay = days[new Date().getDay()];
    const defaults = buildDefaultTimetable();
    const schedule = defaults.find((d) => d.day === currentDay) || defaults[0];

    return sendSuccess(res, { day: currentDay, slots: schedule.slots }, "Today's schedule retrieved");
  } catch (error: any) {
    return sendError(res, 'Failed to fetch today schedule: ' + error.message, 500);
  }
};
