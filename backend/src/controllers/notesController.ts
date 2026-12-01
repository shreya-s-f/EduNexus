import { Request, Response } from 'express';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { memoryStore } from '../config/memoryStore';

const defaultSeedNotes = [
  {
    _id: 'note_1',
    title: 'Module 1 & 2: Architectural Patterns, C4 Modeling & Event-Driven Microservices',
    subjectCode: '21IS61',
    subjectName: 'Software Architecture & Design Patterns',
    department: 'ISE',
    semester: 6,
    section: 'ALL',
    moduleNumber: 'Module 1–2',
    content:
      'Complete lecture slides and annotated case studies covering Layered, Event-Driven, Microkernel, and Saga Orchestration patterns with C4 diagrams.',
    resourceUrl: 'https://github.com/bec-ise-notes/21IS61-software-architecture-modules',
    uploadedBy: 'Dr. S. M. Patil',
    uploadedAt: '2026-11-20',
  },
  {
    _id: 'note_2',
    title: 'Module 3: Kubernetes Pod Autoscaling, Ingress & GitHub Actions CI/CD',
    subjectCode: '21IS62',
    subjectName: 'Full Stack & Cloud Native Web Systems',
    department: 'ISE',
    semester: 6,
    section: 'ALL',
    moduleNumber: 'Module 3',
    content:
      'Hands-on YAML manifests, Helm chart templates, zero-downtime rolling update strategies, and container security checklist.',
    resourceUrl: 'https://github.com/bec-ise-notes/21IS62-cloud-native-k8s',
    uploadedBy: 'Prof. Ananya Rao',
    uploadedAt: '2026-11-24',
  },
  {
    _id: 'note_3',
    title: 'Module 2: Transformer Self-Attention & PyTorch Optimization Notes',
    subjectCode: '21IS63',
    subjectName: 'AI & Deep Learning Applications',
    department: 'ISE',
    semester: 6,
    section: 'A',
    moduleNumber: 'Module 2',
    content:
      'Mathematical derivation of Scaled Dot-Product Attention, Positional Encoding, LayerNorm, and PyTorch gradient clipping code.',
    resourceUrl: 'https://github.com/bec-ise-notes/21IS63-transformers-notes',
    uploadedBy: 'Dr. B. N. Radhika',
    uploadedAt: '2026-11-27',
  },
  {
    _id: 'note_4',
    title: 'Module 4: Elliptic Curve Cryptography (ECC) & Digital Signatures',
    subjectCode: '21IS64',
    subjectName: 'Cryptography & Network Security',
    department: 'ISE',
    semester: 6,
    section: 'ALL',
    moduleNumber: 'Module 4',
    content:
      'Worked examples on secp256k1 point addition, ECDH key exchange, ECDSA verification, and TLS 1.3 handshake breakdown.',
    resourceUrl: 'https://github.com/bec-ise-notes/21IS64-ecc-cryptography',
    uploadedBy: 'Dr. R. Ramanathan',
    uploadedAt: '2026-11-29',
  },
];

const ensureNotesSeeded = () => {
  if (memoryStore.notes.length === 0) {
    memoryStore.notes.push(...defaultSeedNotes);
  }
};

export const getNotes = async (req: Request, res: Response) => {
  try {
    ensureNotesSeeded();
    const { department, subjectCode, search } = req.query;

    let list = [...memoryStore.notes];
    if (department && department !== 'ALL') {
      list = list.filter((n) => n.department.toUpperCase() === (department as string).toUpperCase());
    }
    if (subjectCode && subjectCode !== 'ALL') {
      list = list.filter((n) => n.subjectCode.toUpperCase() === (subjectCode as string).toUpperCase());
    }
    if (search) {
      const q = (search as string).toLowerCase();
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.subjectCode.toLowerCase().includes(q) ||
          n.subjectName.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      );
    }

    return sendSuccess(res, list, 'Study notes retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch notes: ' + error.message, 500);
  }
};

export const createNote = async (req: Request, res: Response) => {
  try {
    ensureNotesSeeded();
    const {
      title,
      subjectCode,
      subjectName,
      department = 'ISE',
      semester = 6,
      section = 'ALL',
      moduleNumber = 'Module 1',
      content,
      resourceUrl,
    } = req.body;

    if (!title || !subjectCode) {
      return sendError(res, 'Note title and subject code are required.', 400);
    }

    const newNote = {
      _id: 'note_' + Date.now(),
      title,
      subjectCode: subjectCode.toUpperCase(),
      subjectName: subjectName || subjectCode.toUpperCase(),
      department: department.toUpperCase(),
      semester: Number(semester) || 6,
      section: section.toUpperCase(),
      moduleNumber,
      content: content || `Lecture notes & reference study material for ${subjectCode.toUpperCase()}.`,
      resourceUrl: resourceUrl || 'https://www.becbgk.edu/',
      uploadedBy: req.user?.name || 'Faculty Member',
      uploadedAt: new Date().toISOString().split('T')[0],
    };

    memoryStore.notes.unshift(newNote);
    return sendSuccess(res, newNote, 'Study note uploaded successfully', 201);
  } catch (error: any) {
    return sendError(res, 'Failed to upload note: ' + error.message, 500);
  }
};

export const deleteNote = async (req: Request, res: Response) => {
  try {
    ensureNotesSeeded();
    const { id } = req.params;
    const idx = memoryStore.notes.findIndex((n) => n._id === id);
    if (idx === -1) {
      return sendError(res, 'Note not found', 404);
    }
    memoryStore.notes.splice(idx, 1);
    return sendSuccess(res, { id }, 'Note deleted successfully');
  } catch (error: any) {
    return sendError(res, 'Failed to delete note: ' + error.message, 500);
  }
};
