import { Router } from 'express';
import { getHostels, getRooms, applyHostelRoom, createHostel, createRoom } from '../controllers/hostelController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/', getHostels);
router.get('/rooms', getRooms);
router.post('/apply', authenticateJwt, applyHostelRoom);
router.post('/', authenticateJwt, authorizeRoles('ADMIN'), createHostel);
router.post('/rooms', authenticateJwt, authorizeRoles('ADMIN'), createRoom);

export default router;
