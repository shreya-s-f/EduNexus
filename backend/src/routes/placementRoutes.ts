import { Router } from 'express';
import {
  getPlacementAnalytics,
  getJobs,
  applyForJob,
  getStudentApplications,
  getInternships,
  createJob,
  deleteJob,
  getAllApplications,
  updateApplicationStatus,
} from '../controllers/placementController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/analytics', getPlacementAnalytics);
router.get('/jobs', getJobs);
router.post('/jobs', authenticateJwt, authorizeRoles('PLACEMENT_OFFICER', 'ADMIN'), createJob);
router.delete('/jobs/:id', authenticateJwt, authorizeRoles('PLACEMENT_OFFICER', 'ADMIN'), deleteJob);
router.post('/jobs/apply', authenticateJwt, applyForJob);
router.get('/my-applications', authenticateJwt, getStudentApplications);
router.get('/applications', authenticateJwt, authorizeRoles('PLACEMENT_OFFICER', 'ADMIN'), getAllApplications);
router.patch('/applications/:id', authenticateJwt, authorizeRoles('PLACEMENT_OFFICER', 'ADMIN'), updateApplicationStatus);
router.get('/internships', getInternships);

export default router;
