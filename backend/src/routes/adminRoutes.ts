import { Router } from 'express';
import {
  getAdminStats,
  getAdminUsers,
  createAdminUser,
  toggleAdminUserStatus,
  deleteAdminUser,
  getAdminComplaints,
  resolveAdminComplaint,
} from '../controllers/adminController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/stats', authenticateJwt, authorizeRoles('ADMIN'), getAdminStats);
router.get('/users', authenticateJwt, authorizeRoles('ADMIN'), getAdminUsers);
router.post('/users', authenticateJwt, authorizeRoles('ADMIN'), createAdminUser);
router.patch('/users/:id/status', authenticateJwt, authorizeRoles('ADMIN'), toggleAdminUserStatus);
router.delete('/users/:id', authenticateJwt, authorizeRoles('ADMIN'), deleteAdminUser);
router.get('/complaints', authenticateJwt, authorizeRoles('ADMIN'), getAdminComplaints);
router.patch('/complaints/:id', authenticateJwt, authorizeRoles('ADMIN'), resolveAdminComplaint);

export default router;
