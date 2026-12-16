import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const deliveries = await prisma.deliveryMission.findMany({
      where: businessId ? { businessId } : undefined,
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(
      deliveries.map((d) => ({
        ...d,
        updatedAt: d.updatedAt.toISOString(),
      }))
    );
  } catch (error) {
    console.error('Error fetching deliveries:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    if (!data.id) {
      return NextResponse.json({ error: 'ID livraison requis.' }, { status: 400 });
    }

    const updated = await prisma.deliveryMission.update({
      where: { id: data.id },
      data: {
        driverId: data.driverId,
        driverName: data.driverName,
        driverPhone: data.driverPhone,
        status: data.status,
        notes: data.notes,
      },
    });

    return NextResponse.json({
      ...updated,
      updatedAt: updated.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error('Error updating delivery:', error);
    return NextResponse.json({ error: 'Failed to update delivery' }, { status: 500 });
  }
}
