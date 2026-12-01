import { Request, Response } from 'express';
import { Department } from '../models/Department';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';

export const getDepartments = async (_req: Request, res: Response) => {
  try {
    if (isUsingMemoryStore) {
      return sendSuccess(res, memoryStore.departments, 'Departments retrieved');
    }
    const departments = await Department.find();
    return sendSuccess(res, departments, 'Departments retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch departments: ' + error.message, 500);
  }
};

export const getDepartmentByCode = async (req: Request, res: Response) => {
  try {
    const { code } = req.params;
    const upperCode = code.toUpperCase();

    if (isUsingMemoryStore) {
      const dept = memoryStore.departments.find(
        (d) => d.code === upperCode || d.name.toLowerCase() === code.toLowerCase()
      );
      if (!dept) return sendError(res, 'Department not found', 404);
      return sendSuccess(res, dept, 'Department details retrieved');
    }

    const dept = await Department.findOne({ code: upperCode });
    if (!dept) return sendError(res, 'Department not found', 404);
    return sendSuccess(res, dept, 'Department details retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch department details: ' + error.message, 500);
  }
};

export const createDepartment = async (req: Request, res: Response) => {
  try {
    const {
      code,
      name,
      description,
      hodName = 'Dr. Faculty Head',
      establishedYear = 2026,
      totalStudents = 120,
      totalFaculty = 12,
      contactEmail,
      image,
    } = req.body;

    if (!code || !name || !description) {
      return sendError(res, 'Department code, name, and description are required.', 400);
    }

    const upperCode = code.toUpperCase();

    if (isUsingMemoryStore) {
      const exists = memoryStore.departments.some((d) => d.code === upperCode);
      if (exists) return sendError(res, `Department ${upperCode} already exists.`, 409);

      const newDept = {
        _id: 'dept_' + Date.now(),
        code: upperCode,
        name,
        description,
        hodName,
        establishedYear: Number(establishedYear),
        totalStudents: Number(totalStudents),
        totalFaculty: Number(totalFaculty),
        contactEmail: contactEmail || `${upperCode.toLowerCase()}.office@becbgk.edu`,
        contactPhone: '+91 8354 234060',
        image: image || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
        labs: [{ name: `${upperCode} Research & Innovation Lab`, description: 'Equipped with modern computing workstations', equipment: ['Workstations', 'Simulation Suites'], capacity: 60 }],
        achievements: [`Established ${name} autonomous curriculum`],
      };
      memoryStore.departments.push(newDept);
      return sendSuccess(res, newDept, 'Department created successfully', 201);
    }

    const created = await Department.create({
      code: upperCode,
      name,
      description,
      hodName,
      establishedYear: Number(establishedYear),
      totalStudents: Number(totalStudents),
      totalFaculty: Number(totalFaculty),
      contactEmail: contactEmail || `${upperCode.toLowerCase()}.office@becbgk.edu`,
      image,
    });
    return sendSuccess(res, created, 'Department created successfully', 201);
  } catch (error: any) {
    return sendError(res, 'Failed to create department: ' + error.message, 500);
  }
};

export const deleteDepartment = async (req: Request, res: Response) => {
  try {
    const upperCode = req.params.code.toUpperCase();
    if (isUsingMemoryStore) {
      const idx = memoryStore.departments.findIndex((d) => d.code === upperCode);
      if (idx === -1) return sendError(res, 'Department not found', 404);
      memoryStore.departments.splice(idx, 1);
      return sendSuccess(res, { code: upperCode }, 'Department removed');
    }
    await Department.findOneAndDelete({ code: upperCode });
    return sendSuccess(res, { code: upperCode }, 'Department removed');
  } catch (error: any) {
    return sendError(res, 'Failed to delete department: ' + error.message, 500);
  }
};
