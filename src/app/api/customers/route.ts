import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialCustomers } from '@/data/initialData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const customers = await prisma.customer.findMany({
      where: businessId ? { businessId } : undefined,
      orderBy: { createdAt: 'desc' },
    });

    if (!businessId && (!customers || customers.length === 0)) {
      return NextResponse.json(initialCustomers);
    }

    const formatted = customers.map((c) => ({
      ...c,
      preferences: typeof c.preferences === 'string' ? JSON.parse(c.preferences) : c.preferences || [],
      createdAt: c.createdAt.toISOString(),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const id = data.id || `cust_${Date.now()}`;

    const newCustomer = await prisma.customer.create({
      data: {
        id,
        businessId,
        name: data.name,
        phone: data.phone || '',
        email: data.email || '',
        address: data.address || '',
        commune: data.commune || 'Pétion-Ville',
        totalSpent: Number(data.totalSpent) || 0,
        ordersCount: Number(data.ordersCount) || 0,
        lastPurchaseDate: data.lastPurchaseDate,
        segment: data.segment || 'new',
        notes: data.notes,
        preferences: JSON.stringify(data.preferences || []),
      },
    });

    return NextResponse.json({
      ...newCustomer,
      preferences: JSON.parse(newCustomer.preferences || '[]'),
      createdAt: newCustomer.createdAt.toISOString(),
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json({ error: 'Failed to create customer' }, { status: 500 });
  }
}
