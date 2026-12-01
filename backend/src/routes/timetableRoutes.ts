import { Router } from 'express';
import {
  getWeeklyTimetable,
  getTodaySchedule,
  updateTimetableSlot,
  getTimetableNotifications,
} from '../controllers/timetableController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/weekly', authenticateJwt, getWeeklyTimetable);
router.get('/today', authenticateJwt, getTodaySchedule);
router.get('/notifications', authenticateJwt, getTimetableNotifications);
router.put('/update', authenticateJwt, authorizeRoles('FACULTY', 'HOD', 'ADMIN'), updateTimetableSlot);

export default router;
