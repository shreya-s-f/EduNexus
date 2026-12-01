import { Router } from 'express';
import { getDepartments, getDepartmentByCode, createDepartment, deleteDepartment } from '../controllers/departmentController';
import { authenticateJwt } from '../middleware/auth';
import { authorizeRoles } from '../middleware/rbac';

const router = Router();

router.get('/', getDepartments);
router.get('/:code', getDepartmentByCode);
router.post('/', authenticateJwt, authorizeRoles('ADMIN', 'HOD'), createDepartment);
router.delete('/:code', authenticateJwt, authorizeRoles('ADMIN'), deleteDepartment);

export default router;
