import { Router } from 'express';
import { getNotes, createNote, deleteNote } from '../controllers/notesController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/', authenticateJwt, getNotes);
router.post('/', authenticateJwt, authorizeRoles('FACULTY', 'HOD', 'ADMIN'), createNote);
router.delete('/:id', authenticateJwt, authorizeRoles('FACULTY', 'HOD', 'ADMIN'), deleteNote);

export default router;
