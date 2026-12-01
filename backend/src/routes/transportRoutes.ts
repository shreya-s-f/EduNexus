import { Router } from 'express';
import { getBuses, getBusLiveLocation, createBus, deleteBus } from '../controllers/transportController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/', getBuses);
router.get('/live/:busNumber', getBusLiveLocation);
router.post('/', authenticateJwt, authorizeRoles('ADMIN'), createBus);
router.delete('/:id', authenticateJwt, authorizeRoles('ADMIN'), deleteBus);

export default router;
