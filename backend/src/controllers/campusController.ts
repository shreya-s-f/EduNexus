import { Request, Response } from 'express';
import { CampusLocation } from '../models/CampusLocation';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';

export const getCampusLocations = async (req: Request, res: Response) => {
  try {
    const { category, search } = req.query;

    if (isUsingMemoryStore) {
      let filtered = [...memoryStore.campusLocations];
      if (category && category !== 'ALL') {
        filtered = filtered.filter((l) => l.category.toLowerCase() === (category as string).toLowerCase());
      }
      if (search) {
        const query = (search as string).toLowerCase();
        filtered = filtered.filter(
          (l) =>
            l.name.toLowerCase().includes(query) ||
            l.building.toLowerCase().includes(query) ||
            l.description.toLowerCase().includes(query)
        );
      }
      return sendSuccess(res, filtered, 'Campus locations retrieved');
    }

    const filter: any = {};
    if (category && category !== 'ALL') filter.category = category;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { building: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const locations = await CampusLocation.find(filter);
    return sendSuccess(res, locations, 'Campus locations retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch campus locations: ' + error.message, 500);
  }
};

export const createCampusLocation = async (req: Request, res: Response) => {
  try {
    const {
      name,
      category = 'Academic blocks',
      building,
      floor = 'Ground Floor',
      roomNumber = 'Block-01',
      description,
      timing = '08:30 AM – 05:30 PM',
      contactNumber = '+91 8354 234060',
      facilities = [],
      mapCoordinates = { x: 50, y: 50 },
    } = req.body;

    if (!name || !building || !description) {
      return sendError(res, 'Location name, building, and description are required.', 400);
    }

    if (isUsingMemoryStore) {
      const newLoc = {
        _id: 'loc_' + Date.now(),
        name,
        category,
        building,
        floor,
        roomNumber,
        description,
        timing,
        contactNumber,
        facilities: Array.isArray(facilities) ? facilities : String(facilities).split(',').map((s) => s.trim()).filter(Boolean),
        mapCoordinates,
      };
      memoryStore.campusLocations.unshift(newLoc);
      return sendSuccess(res, newLoc, 'Campus location added successfully', 201);
    }

    const created = await CampusLocation.create({
      name,
      category,
      building,
      floor,
      roomNumber,
      description,
      timing,
      contactNumber,
      facilities,
      mapCoordinates,
    });
    return sendSuccess(res, created, 'Campus location added successfully', 201);
  } catch (error: any) {
    return sendError(res, 'Failed to add campus location: ' + error.message, 500);
  }
};
