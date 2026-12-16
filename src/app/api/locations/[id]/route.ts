import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.location.update({
      where: { id },
      data: {
        name: data.name,
        type: data.type,
        address: data.address,
        commune: data.commune,
        phone: data.phone,
        managerName: data.managerName,
        isActive: data.isActive,
        stockCount: data.stockCount,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating location:', error);
    return NextResponse.json({ error: 'Failed to update location' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const businessId = new URL(request.url).searchParams.get('businessId');
    const result = await prisma.location.deleteMany({ where: { id, ...(businessId ? { businessId } : {}) } });
    if (result.count === 0) return NextResponse.json({ error: 'Succursale introuvable.' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting location:', error);
    return NextResponse.json({ error: 'Failed to delete location' }, { status: 500 });
  }
}
