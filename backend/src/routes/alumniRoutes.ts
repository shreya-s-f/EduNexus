import { Router } from 'express';
import {
  getAlumniDirectory,
  getMentorshipRequests,
  updateMentorshipStatus,
  getJobReferrals,
  createJobReferral,
  donateToEndowment,
} from '../controllers/alumniController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/', getAlumniDirectory);
router.get('/mentorship', authenticateJwt, getMentorshipRequests);
router.patch('/mentorship/:id', authenticateJwt, authorizeRoles('ALUMNI', 'ADMIN', 'PLACEMENT_OFFICER'), updateMentorshipStatus);
router.get('/referrals', authenticateJwt, getJobReferrals);
router.post('/referrals', authenticateJwt, authorizeRoles('ALUMNI', 'ADMIN', 'PLACEMENT_OFFICER'), createJobReferral);
router.post('/donate', authenticateJwt, donateToEndowment);

export default router;
