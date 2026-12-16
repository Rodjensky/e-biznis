import { NextResponse } from 'next/server';
import type { Prisma } from '@prisma/client';
import prisma from '@/lib/prisma';

const accessLevels = new Set([
  'Oui',
  'Non',
  'Tous',
  'Édition',
  'Vente',
  'Création',
  'Lecture',
  'Reçus',
  'Limité',
  'Aucun',
]);

function isValidPermissions(value: unknown): value is Array<Record<string, string>> {
  if (!Array.isArray(value)) return false;

  return value.every((row) =>
    !!row && typeof row === 'object' && !Array.isArray(row) &&
    typeof row.module === 'string' &&
    Object.entries(row).every(([key, access]) =>
      key === 'module' || (key === 'owner' && (access === 'Oui' || access === 'Tous')) ||
      (key !== 'owner' && typeof access === 'string' && accessLevels.has(access))
    )
  );
}

export async function GET(request: Request) {
  try {
    const businessId = new URL(request.url).searchParams.get('businessId');
    if (!businessId) return NextResponse.json({ error: 'businessId requis.' }, { status: 400 });

    const config = await prisma.rolePermissionConfig.findUnique({ where: { businessId } });
    return NextResponse.json(config?.permissions ?? null);
  } catch (error) {
    console.error('Error fetching role permissions:', error);
    return NextResponse.json({ error: 'Impossible de charger les permissions.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    if (typeof data.businessId !== 'string' || !data.businessId || !isValidPermissions(data.permissions)) {
      return NextResponse.json({ error: 'Configuration de permissions invalide.' }, { status: 400 });
    }

    const config = await prisma.rolePermissionConfig.upsert({
      where: { businessId: data.businessId },
      create: {
        businessId: data.businessId,
        permissions: data.permissions as Prisma.InputJsonValue,
      },
      update: { permissions: data.permissions as Prisma.InputJsonValue },
    });

    return NextResponse.json({ permissions: config.permissions, updatedAt: config.updatedAt });
  } catch (error) {
    console.error('Error saving role permissions:', error);
    return NextResponse.json({ error: 'Impossible d’enregistrer les permissions.' }, { status: 500 });
  }
}
