import { Request, Response } from 'express';
import { Bus } from '../models/Bus';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { isUsingMemoryStore, memoryStore } from '../config/memoryStore';

export const getBuses = async (req: Request, res: Response) => {
  try {
    const { search, route } = req.query;

    if (isUsingMemoryStore) {
      let filtered = [...memoryStore.buses];
      if (route) {
        filtered = filtered.filter((b) => b.routeNumber === route || b.routeName.includes(route as string));
      }
      if (search) {
        const query = (search as string).toLowerCase();
        filtered = filtered.filter(
          (b) =>
            b.busNumber.toLowerCase().includes(query) ||
            b.routeName.toLowerCase().includes(query) ||
            b.stops.some((s: any) => s.stopName.toLowerCase().includes(query))
        );
      }
      return sendSuccess(res, filtered, 'Buses retrieved');
    }

    const filter: any = {};
    if (route) filter.$or = [{ routeNumber: route }, { routeName: { $regex: route, $options: 'i' } }];
    if (search) {
      filter.$or = [
        { busNumber: { $regex: search, $options: 'i' } },
        { routeName: { $regex: search, $options: 'i' } },
        { 'stops.stopName': { $regex: search, $options: 'i' } },
      ];
    }

    const buses = await Bus.find(filter);
    return sendSuccess(res, buses, 'Buses retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch buses: ' + error.message, 500);
  }
};

export const createBus = async (req: Request, res: Response) => {
  try {
    const {
      busNumber,
      routeNumber = 'R-05',
      routeName,
      driverName = 'Sri. Basavaraj Patil',
      driverPhone = '+91 98450 55443',
      capacity = 52,
      stops = [],
    } = req.body;

    if (!busNumber || !routeName) {
      return sendError(res, 'Bus number and route name are required.', 400);
    }

    const formattedStops = Array.isArray(stops) && stops.length > 0
      ? stops
      : [
          { stopName: 'Navanagar Sector 14', arrivalTime: '07:45 AM' },
          { stopName: 'Bagalkot Railway Station', arrivalTime: '08:05 AM' },
          { stopName: 'BEC Vidyagiri Main Gate', arrivalTime: '08:25 AM' },
        ];

    if (isUsingMemoryStore) {
      const newBus = {
        _id: 'bus_' + Date.now(),
        busNumber: busNumber.toUpperCase(),
        routeNumber,
        routeName,
        driverName,
        driverPhone,
        capacity: Number(capacity),
        status: 'On Route',
        stops: formattedStops,
      };
      memoryStore.buses.unshift(newBus);
      return sendSuccess(res, newBus, 'Campus bus route added successfully', 201);
    }

    const created = await Bus.create({
      busNumber: busNumber.toUpperCase(),
      routeNumber,
      routeName,
      driverName,
      driverPhone,
      capacity: Number(capacity),
      stops: formattedStops,
    });
    return sendSuccess(res, created, 'Campus bus route added successfully', 201);
  } catch (error: any) {
    return sendError(res, 'Failed to add bus: ' + error.message, 500);
  }
};

export const deleteBus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (isUsingMemoryStore) {
      const idx = memoryStore.buses.findIndex((b) => b._id === id);
      if (idx === -1) return sendError(res, 'Bus not found', 404);
      memoryStore.buses.splice(idx, 1);
      return sendSuccess(res, { id }, 'Bus removed from fleet');
    }
    await Bus.findByIdAndDelete(id);
    return sendSuccess(res, { id }, 'Bus removed from fleet');
  } catch (error: any) {
    return sendError(res, 'Failed to remove bus: ' + error.message, 500);
  }
};

export const getBusLiveLocation = async (req: Request, res: Response) => {
  try {
    const { busNumber } = req.params;

    // Simulate real-time GPS coordinate drift around BEC Bagalkote Vidyagiri Campus
    const baseLat = 16.1853;
    const baseLng = 75.6968;
    const jitter = (Math.random() - 0.5) * 0.008;

    const liveData = {
      busNumber,
      latitude: Number((baseLat + jitter).toFixed(5)),
      longitude: Number((baseLng + jitter).toFixed(5)),
      speedKmH: Math.floor(28 + Math.random() * 18),
      heading: 'Towards BEC Vidyagiri Main Gate, Bagalkote',
      nextStop: 'Vidyagiri Circle, Bagalkote',
      estimatedArrivalMin: 8,
      updatedAt: new Date().toISOString(),
    };

    return sendSuccess(res, liveData, 'Live bus telemetry retrieved');
  } catch (error: any) {
    return sendError(res, 'Failed to fetch live bus location: ' + error.message, 500);
  }
};
