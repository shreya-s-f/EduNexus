import { Request, Response } from 'express';
import { Alumni } from '../models/Alumni';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';

// In-memory store for alumni mentorship requests, referrals, and donations
const alumniMentorshipStore: any[] = [
  {
    id: 1,
    studentName: 'Rahul Sharma',
    usn: '1EN21IS045',
    branch: 'Information Science & Engineering',
    semester: '6th Semester',
    topic: 'Transitioning from College to High-Scale Backend Engineering at Google',
    requestedDate: '24 Nov 2026, 6:00 PM IST',
    status: 'Pending',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 2,
    studentName: 'Ananya Rao',
    usn: '1EN21CS018',
    branch: 'Computer Science & Engineering',
    semester: '8th Semester',
    topic: 'Guidance on Distributed Systems & MS in Computer Science in USA',
    requestedDate: '26 Nov 2026, 7:30 PM IST',
    status: 'Pending',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 3,
    studentName: 'Varun Nair',
    usn: '1EN22EC032',
    branch: 'Electronics & Communication',
    semester: '4th Semester',
    topic: 'Embedded AI and Edge Computing Career Roadmap',
    requestedDate: '28 Nov 2026, 5:00 PM IST',
    status: 'Accepted',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
];

const alumniReferralsStore: any[] = [
  {
    id: 1,
    title: 'Software Development Engineer II (Backend / Go)',
    company: 'Google Cloud Platform',
    location: 'Bengaluru / Hybrid',
    batchEligible: '2024, 2025, 2026 graduates',
    deadline: '15 Dec 2026',
    applicantsCount: 14,
  },
  {
    id: 2,
    title: 'Systems & Distributed Storage Intern',
    company: 'Google',
    location: 'Hyderabad, India',
    batchEligible: '2027 graduates (Pre-final year)',
    deadline: '20 Dec 2026',
    applicantsCount: 38,
  },
  {
    id: 3,
    title: 'Site Reliability & Infrastructure Specialist',
    company: 'Datadog / Partner Tech',
    location: 'Remote',
    batchEligible: '2024, 2025 graduates',
    deadline: '30 Nov 2026',
    applicantsCount: 9,
  },
];

const alumniDonationsStore: any[] = [];

export const getAlumniDirectory = async (req: Request, res: Response) => {
  try {
    const { department, search } = req.query;

    if (isUsingMemoryStore) {
      let filtered = [...memoryStore.alumni];
      if (department) {
        filtered = filtered.filter((a) => a.department.toLowerCase() === (department as string).toLowerCase());
      }
      if (search) {
        const query = (search as string).toLowerCase();
        filtered = filtered.filter(
          (a) =>
            a.name.toLowerCase().includes(query) ||
            a.company.toLowerCase().includes(query) ||
            a.designation.toLowerCase().includes(query)
        );
      }
      return sendSuccess(res, filtered, 'Alumni directory retrieved');
    }

    const filter: any = {};
    if (department) filter.department = department;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { designation: { $regex: search, $options: 'i' } },
      ];
    }

    const alumni = await Alumni.find(filter).sort({ graduationYear: -1 });
    return sendSuccess(res, alumni, 'Alumni directory retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch alumni: ' + error.message, 500);
  }
};

export const getMentorshipRequests = async (_req: Request, res: Response) => {
  return sendSuccess(res, alumniMentorshipStore, 'Mentorship requests retrieved');
};

export const updateMentorshipStatus = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    const idx = alumniMentorshipStore.findIndex((m) => m.id === id);
    if (idx === -1) return sendError(res, 'Mentorship request not found', 404);
    if (status === 'Declined') {
      alumniMentorshipStore.splice(idx, 1);
      return sendSuccess(res, { id, status: 'Declined' }, 'Mentorship request declined');
    }
    alumniMentorshipStore[idx].status = status || 'Accepted';
    return sendSuccess(res, alumniMentorshipStore[idx], `Mentorship ${alumniMentorshipStore[idx].status}`);
  } catch (error: any) {
    return sendError(res, 'Failed to update mentorship request: ' + error.message, 500);
  }
};

export const getJobReferrals = async (_req: Request, res: Response) => {
  return sendSuccess(res, alumniReferralsStore, 'Alumni job referrals retrieved');
};

export const createJobReferral = async (req: Request, res: Response) => {
  try {
    const { title, company, location = 'Bengaluru, India', batchEligible = '2025, 2026 Graduating Batches', deadline = '31 Dec 2026' } = req.body;
    if (!title || !company) {
      return sendError(res, 'Job title and company name are required.', 400);
    }
    const created = {
      id: Date.now(),
      title,
      company,
      location,
      batchEligible,
      deadline,
      applicantsCount: 0,
      postedBy: req.user?.name || 'Alumni Member',
    };
    alumniReferralsStore.unshift(created);
    return sendSuccess(res, created, 'Alumni referral posted successfully', 201);
  } catch (error: any) {
    return sendError(res, 'Failed to post referral: ' + error.message, 500);
  }
};

export const donateToEndowment = async (req: Request, res: Response) => {
  try {
    const { amount = 10000, fundName = 'BEC Scholarship & Innovation Endowment' } = req.body;
    const record = {
      id: 'don_' + Date.now(),
      donor: req.user?.name || 'Priyanka Sundaram',
      amount: Number(amount),
      fundName,
      date: new Date().toISOString().split('T')[0],
    };
    alumniDonationsStore.unshift(record);
    return sendSuccess(res, record, 'Endowment contribution recorded successfully', 201);
  } catch (error: any) {
    return sendError(res, 'Failed to record contribution: ' + error.message, 500);
  }
};
