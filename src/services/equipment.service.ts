import prisma from '../lib/prisma.js';

export async function listEquipments() {
  return prisma.equipment.findMany({
    include: { responsible: true }
  });
}

export async function findEquipmentById(id: string) {
  return prisma.equipment.findUnique({
    where: { id },
    include: { responsible: true }
  });
}

export async function createEquipment(data: any) {
  const { serialNumber, brand, model, type, assetTag } = data;
  return prisma.equipment.create({
    data: {
      serialNumber,
      brand,
      model,
      type,
      assetTag
    }
  });
}
