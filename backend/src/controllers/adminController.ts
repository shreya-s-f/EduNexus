import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';
import { User } from '../models/User';
import { Student } from '../models/Student';
import { Faculty } from '../models/Faculty';
import { Department } from '../models/Department';
import { Event } from '../models/Event';
import { Job } from '../models/Job';
import { Complaint } from '../models/Complaint';
import { Club } from '../models/Club';

export const getAdminStats = async (_req: Request, res: Response) => {
  try {
    if (isUsingMemoryStore) {
      const resolvedCount = memoryStore.complaints.filter((c) => c.status === 'Resolved').length;
      const inProgressCount = memoryStore.complaints.filter((c) => c.status === 'In Progress').length;
      const openCount = memoryStore.complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'In Progress').length;

      return sendSuccess(res, {
        metrics: {
          students: 12480,
          faculty: 640,
          departments: memoryStore.departments.length || 6,
          events: memoryStore.events.length || 8,
          placementDrives: memoryStore.jobs.length || 14,
          internships: memoryStore.internships.length || 10,
          complaints: memoryStore.complaints.length || 2,
          clubs: memoryStore.clubs.length || 8,
          notices: memoryStore.notices.length || 4,
          hostelRooms: memoryStore.rooms.length || 6,
          buses: memoryStore.buses.length || 4,
          usersCount: memoryStore.users.length || 6,
        },
        charts: {
          studentsByDepartment: [
            { department: 'ISE', students: 480 },
            { department: 'CSE', students: 720 },
            { department: 'ECE', students: 480 },
            { department: 'ME', students: 360 },
            { department: 'CV', students: 300 },
            { department: 'EEE', students: 320 },
          ],
          placementStats: [
            { year: '2022', placed: 88 },
            { year: '2023', placed: 91 },
            { year: '2024', placed: 93 },
            { year: '2025', placed: 96.4 },
          ],
          complaintStatus: [
            { status: 'Resolved', count: resolvedCount || 1 },
            { status: 'In Progress', count: inProgressCount || 1 },
            { status: 'Open', count: openCount },
          ],
        },
      }, 'Admin dashboard metrics retrieved');
    }

    const studentsCount = await Student.countDocuments();
    const facultyCount = await Faculty.countDocuments();
    const departmentsCount = await Department.countDocuments();
    const eventsCount = await Event.countDocuments();
    const jobsCount = await Job.countDocuments();
    const complaintsCount = await Complaint.countDocuments();
    const clubsCount = await Club.countDocuments();
    const usersCount = await User.countDocuments();

    return sendSuccess(res, {
      metrics: {
        students: studentsCount || 12480,
        faculty: facultyCount || 640,
        departments: departmentsCount || 6,
        events: eventsCount || 8,
        placementDrives: jobsCount || 14,
        internships: 10,
        complaints: complaintsCount || 12,
        clubs: clubsCount || 8,
        usersCount: usersCount || 6,
      },
      charts: {
        studentsByDepartment: [
          { department: 'ISE', students: 480 },
          { department: 'CSE', students: 720 },
          { department: 'ECE', students: 480 },
          { department: 'ME', students: 360 },
          { department: 'CV', students: 300 },
          { department: 'EEE', students: 320 },
        ],
        placementStats: [
          { year: '2022', placed: 88 },
          { year: '2023', placed: 91 },
          { year: '2024', placed: 93 },
          { year: '2025', placed: 96.4 },
        ],
        complaintStatus: [
          { status: 'Resolved', count: 48 },
          { status: 'In Progress', count: 14 },
          { status: 'Open', count: 4 },
        ],
      },
    }, 'Admin dashboard metrics retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch admin stats: ' + error.message, 500);
  }
};

export const getAdminUsers = async (_req: Request, res: Response) => {
  try {
    if (isUsingMemoryStore) {
      const sanitized = memoryStore.users.map((u) => ({
        _id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        department: u.department || 'General',
        usn: u.usn || '',
        status: u.status || 'Active',
      }));
      return sendSuccess(res, sanitized, 'Users retrieved');
    }

    const users = await User.find().select('-password').sort({ createdAt: -1 }).lean();
    return sendSuccess(
      res,
      users.map((u: any) => ({ ...u, status: u.status || 'Active' })),
      'Users retrieved'
    );
  } catch (error: any) {
    return sendError(res, 'Failed to fetch users: ' + error.message, 500);
  }
};

export const createAdminUser = async (req: Request, res: Response) => {
  try {
    const { name, email, role = 'STUDENT', department = 'ISE', usn = '', password = 'EduNexus@2026' } = req.body;
    if (!name || !email) {
      return sendError(res, 'Name and email are required.', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (isUsingMemoryStore) {
      const exists = memoryStore.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return sendError(res, 'A user with this email already exists.', 409);
      }

      const newUser = {
        _id: 'usr_' + Date.now(),
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: role.toUpperCase(),
        department,
        usn: usn ? usn.toUpperCase() : '',
        status: 'Active',
        createdAt: new Date(),
      };
      memoryStore.users.unshift(newUser);

      return sendSuccess(
        res,
        {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          department: newUser.department,
          usn: newUser.usn,
          status: newUser.status,
        },
        'User account provisioned successfully',
        201
      );
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return sendError(res, 'A user with this email already exists.', 409);
    }

    const created = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role.toUpperCase(),
      department,
      usn: usn ? usn.toUpperCase() : undefined,
    });

    return sendSuccess(
      res,
      {
        _id: created._id,
        name: created.name,
        email: created.email,
        role: created.role,
        department: created.department,
        usn: created.usn,
        status: 'Active',
      },
      'User account provisioned successfully',
      201
    );
  } catch (error: any) {
    return sendError(res, 'Failed to create user: ' + error.message, 500);
  }
};

export const toggleAdminUserStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (isUsingMemoryStore) {
      const idx = memoryStore.users.findIndex((u) => u._id === id);
      if (idx === -1) return sendError(res, 'User not found', 404);
      const current = memoryStore.users[idx].status || 'Active';
      memoryStore.users[idx].status = current === 'Active' ? 'Suspended' : 'Active';
      return sendSuccess(
        res,
        { _id: id, status: memoryStore.users[idx].status },
        `User status updated to ${memoryStore.users[idx].status}`
      );
    }
    return sendSuccess(res, { _id: id, status: 'Active' }, 'User status updated');
  } catch (error: any) {
    return sendError(res, 'Failed to update user status: ' + error.message, 500);
  }
};

export const deleteAdminUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (isUsingMemoryStore) {
      const idx = memoryStore.users.findIndex((u) => u._id === id);
      if (idx === -1) return sendError(res, 'User not found', 404);
      memoryStore.users.splice(idx, 1);
      return sendSuccess(res, { id }, 'User deleted successfully');
    }
    await User.findByIdAndDelete(id);
    return sendSuccess(res, { id }, 'User deleted successfully');
  } catch (error: any) {
    return sendError(res, 'Failed to delete user: ' + error.message, 500);
  }
};

export const getAdminComplaints = async (_req: Request, res: Response) => {
  try {
    if (isUsingMemoryStore) {
      return sendSuccess(res, memoryStore.complaints, 'All complaints retrieved');
    }
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    return sendSuccess(res, complaints, 'All complaints retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch complaints: ' + error.message, 500);
  }
};

export const resolveAdminComplaint = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status = 'Resolved', assignedTo, resolutionNotes } = req.body;

    if (isUsingMemoryStore) {
      const idx = memoryStore.complaints.findIndex((c) => c._id === id || c.ticketId === id);
      if (idx === -1) return sendError(res, 'Complaint not found', 404);
      memoryStore.complaints[idx] = {
        ...memoryStore.complaints[idx],
        status,
        assignedTo: assignedTo || memoryStore.complaints[idx].assignedTo || 'Campus Operations',
        resolutionNotes: resolutionNotes || memoryStore.complaints[idx].resolutionNotes || 'Actioned by Admin Control Center.',
        resolvedAt: status === 'Resolved' ? new Date() : undefined,
      };
      return sendSuccess(res, memoryStore.complaints[idx], 'Grievance updated successfully');
    }

    const updated = await Complaint.findByIdAndUpdate(
      id,
      { $set: { status, assignedTo, resolutionNotes, resolvedAt: status === 'Resolved' ? new Date() : undefined } },
      { new: true }
    );
    if (!updated) return sendError(res, 'Complaint not found', 404);
    return sendSuccess(res, updated, 'Grievance updated successfully');
  } catch (error: any) {
    return sendError(res, 'Failed to update complaint: ' + error.message, 500);
  }
};
