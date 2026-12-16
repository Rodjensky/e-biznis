import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    return NextResponse.json({
      ...customer,
      preferences: typeof customer.preferences === 'string' ? JSON.parse(customer.preferences) : customer.preferences || [],
      createdAt: customer.createdAt.toISOString(),
    });
  } catch (error) {
    console.error('Error fetching customer:', error);
    return NextResponse.json({ error: 'Failed to fetch customer' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.customer.update({
      where: { id },
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        commune: data.commune,
        totalSpent: data.totalSpent !== undefined ? Number(data.totalSpent) : undefined,
        ordersCount: data.ordersCount !== undefined ? Number(data.ordersCount) : undefined,
        lastPurchaseDate: data.lastPurchaseDate,
        segment: data.segment,
        notes: data.notes,
        preferences: data.preferences ? JSON.stringify(data.preferences) : undefined,
      },
    });

    return NextResponse.json({
      ...updated,
      preferences: typeof updated.preferences === 'string' ? JSON.parse(updated.preferences) : updated.preferences || [],
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (error) {
    console.error('Error updating customer:', error);
    return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.customer.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting customer:', error);
    return NextResponse.json({ error: 'Failed to delete customer' }, { status: 500 });
  }
}
