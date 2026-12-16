import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialLocations } from '@/data/initialData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');
    const locations = await prisma.location.findMany({
      where: businessId ? { businessId } : undefined,
      orderBy: { createdAt: 'asc' },
    });
    if (businessId) return NextResponse.json(locations);
    return NextResponse.json(locations.length ? locations : initialLocations);
  } catch (error) {
    console.error('Error fetching locations:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const business = await prisma.businessProfile.findUnique({ where: { id: businessId }, select: { plan: true } });
    const plan = business?.plan || 'standard';
    if (plan === 'basic') {
      return NextResponse.json({ error: 'La gestion des succursales est disponible avec les forfaits Standard et Premium.' }, { status: 403 });
    }

    const maxLocations = plan === 'premium' || plan === 'enterprise' ? 4 : 2;
    const count = await prisma.location.count({ where: { businessId } });
    if (count >= maxLocations) {
      return NextResponse.json({ error: `La limite de ${maxLocations} succursales de votre forfait est atteinte.` }, { status: 409 });
    }

    const location = await prisma.location.create({
      data: {
        id: data.id || `loc_${Date.now()}`,
        businessId,
        name: data.name,
        type: data.type || 'store',
        address: data.address || '',
        commune: data.commune || 'Pétion-Ville',
        phone: data.phone || '',
        managerName: data.managerName || '',
        isActive: data.isActive ?? true,
        stockCount: data.stockCount ?? 0,
      },
    });
    return NextResponse.json(location, { status: 201 });
  } catch (error) {
    console.error('Error saving location:', error);
    return NextResponse.json({ error: 'Failed to save location' }, { status: 500 });
  }
}
