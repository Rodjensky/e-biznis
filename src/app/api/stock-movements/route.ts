import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const movements = await prisma.stockMovement.findMany({
      where: businessId ? { businessId } : undefined,
      orderBy: { timestamp: 'desc' },
    });

    return NextResponse.json(
      movements.map((m) => ({
        ...m,
        timestamp: m.timestamp.toISOString(),
      }))
    );
  } catch (error) {
    console.error('Error fetching stock movements:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const id = data.id || `mov_${Date.now()}`;

    const movement = await prisma.stockMovement.create({
      data: {
        id,
        businessId,
        productId: data.productId,
        productName: data.productName,
        type: data.type || 'adjustment',
        quantity: Number(data.quantity) || 0,
        previousStock: Number(data.previousStock) || 0,
        newStock: Number(data.newStock) || 0,
        sourceLocation: data.sourceLocation || '',
        targetLocation: data.targetLocation || null,
        reference: data.reference || '',
        performedBy: data.performedBy || 'Admin',
        reason: data.reason || null,
      },
    });

    return NextResponse.json(
      {
        ...movement,
        timestamp: movement.timestamp.toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating stock movement:', error);
    return NextResponse.json({ error: 'Failed to create stock movement' }, { status: 500 });
  }
}
