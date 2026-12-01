import { Router } from 'express';
import { getClassRoster, getStudentAttendanceSummary, markBatchAttendance } from '../controllers/attendanceController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/roster', authenticateJwt, authorizeRoles('FACULTY', 'HOD', 'ADMIN'), getClassRoster);
router.get('/summary', authenticateJwt, getStudentAttendanceSummary);
router.post('/mark', authenticateJwt, authorizeRoles('FACULTY', 'HOD', 'ADMIN'), markBatchAttendance);

export default router;
