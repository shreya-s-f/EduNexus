import { Router } from 'express';
import { getCampusLocations, createCampusLocation } from '../controllers/campusController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/locations', getCampusLocations);
router.post('/locations', authenticateJwt, authorizeRoles('ADMIN'), createCampusLocation);

export default router;
