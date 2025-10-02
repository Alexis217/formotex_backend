import { Request, Response } from 'express';
import * as equipmentService from '../services/equipment.service.js';
import { successResponse } from '../utils/responses.js';

export async function getEquipments(req: Request, res: Response) {
  const equipments = await equipmentService.listEquipments();
  res.json(successResponse(equipments));
}

export async function getEquipmentById(req: Request, res: Response) {
  const equipment = await equipmentService.findEquipmentById(req.params.id!);
  if (!equipment) return res.status(404).json({ message: 'Equipo no encontrado' });
  res.json(successResponse(equipment));
}

export async function createEquipment(req: Request, res: Response) {
  const newEquipment = await equipmentService.createEquipment(req.body);
  res.status(201).json(successResponse(newEquipment));
}
