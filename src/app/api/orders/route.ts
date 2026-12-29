import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialOrders } from '@/data/initialData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const orders = await prisma.order.findMany({
      where: businessId ? { businessId } : undefined,
      include: {
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!businessId && (!orders || orders.length === 0)) {
      return NextResponse.json(initialOrders);
    }

    const formatted = orders.map((o) => ({
      ...o,
      timeline: typeof o.timeline === 'string' ? JSON.parse(o.timeline) : o.timeline,
      createdAt: o.createdAt.toISOString(),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const id = data.id || `ord_${Date.now()}`;
    const business = await prisma.businessProfile.findUnique({ where: { id: businessId }, select: { name: true } });
    const companyPrefix = (business?.name || 'Entreprise')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'ENT';
    const orderNumber = data.orderNumber && !/^RK-/i.test(data.orderNumber)
      ? data.orderNumber
      : `${companyPrefix}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = await prisma.order.create({
      data: {
        id,
        businessId,
        orderNumber,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail,
        source: data.source || 'website',
        status: data.status || 'pending',
        paymentStatus: data.paymentStatus || 'pending',
        paymentMethod: data.paymentMethod || 'moncash',
        subtotal: Number(data.subtotal) || 0,
        tax: Number(data.tax) || 0,
        deliveryFee: Number(data.deliveryFee) || 0,
        discount: Number(data.discount) || 0,
        total: Number(data.total) || 0,
        deliveryType: data.deliveryType || 'home',
        deliveryAddress: data.deliveryAddress,
        deliveryCommune: data.deliveryCommune,
        driverId: data.driverId,
        driverName: data.driverName,
        notes: data.notes,
        locationId: data.locationId || `loc_${businessId}`,
        timeline: JSON.stringify(data.timeline || [
          { step: 'Commande reçue', timestamp: new Date().toISOString(), completed: true },
          { step: 'En préparation', timestamp: '', completed: false },
          { step: 'Prêt pour expédition', timestamp: '', completed: false },
          { step: 'En cours de livraison', timestamp: '', completed: false },
          { step: 'Livré', timestamp: '', completed: false },
        ]),
        items: {
          create: (data.items || []).map((item: any) => ({
            productId: item.productId || item.id,
            productName: item.productName || item.name,
            sku: item.sku || 'SKU',
            price: Number(item.price) || 0,
            quantity: Number(item.quantity) || 1,
            image: item.image,
            variantName: item.variantName,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    // Create delivery mission if home/relay delivery
    if (data.deliveryType !== 'pickup') {
      await prisma.deliveryMission.create({
        data: {
          id: `del_${Date.now()}`,
          businessId,
          orderId: newOrder.id,
          orderNumber: newOrder.orderNumber,
          customerName: newOrder.customerName,
          customerPhone: newOrder.customerPhone,
          address: newOrder.deliveryAddress || '',
          commune: newOrder.deliveryCommune || 'Pétion-Ville',
          status: 'preparing',
          deliveryFee: newOrder.deliveryFee,
          deliveryType: newOrder.deliveryType,
          pickupLocation: data.pickupLocation || 'Boutique Principale',
          notes: newOrder.notes,
        },
      });
    }

    return NextResponse.json({
      ...newOrder,
      timeline: JSON.parse(newOrder.timeline),
      createdAt: newOrder.createdAt.toISOString(),
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
