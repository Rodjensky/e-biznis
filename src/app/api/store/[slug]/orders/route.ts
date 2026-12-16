import { NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import prisma from '@/lib/prisma';

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const body = await request.json();
    if (!body.customerName?.trim() || !body.customerPhone?.trim() || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: 'Ajoutez un nom, un téléphone et au moins un article.' }, { status: 400 });
    }

    const business = await prisma.businessProfile.findFirst({ where: { slug }, select: { id: true, commune: true } });
    if (!business) return NextResponse.json({ error: 'Boutique introuvable.' }, { status: 404 });
    const config = await prisma.websiteConfig.findFirst({ where: { businessId: business.id }, select: { published: true } });
    if (!config?.published) return NextResponse.json({ error: 'Cette boutique n’accepte pas encore les commandes.' }, { status: 404 });

    const quantities = new Map<string, number>();
    for (const item of body.items) {
      if (typeof item.productId !== 'string' || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
        return NextResponse.json({ error: 'Un article du panier est invalide.' }, { status: 400 });
      }
      quantities.set(item.productId, (quantities.get(item.productId) || 0) + item.quantity);
    }

    const products = await prisma.product.findMany({
      where: { businessId: business.id, status: 'published', id: { in: [...quantities.keys()] } },
      select: { id: true, name: true, sku: true, price: true, salePrice: true, images: true, stock: true },
    });
    if (products.length !== quantities.size) return NextResponse.json({ error: 'Un ou plusieurs articles ne sont plus disponibles.' }, { status: 409 });
    if (products.some((product) => (quantities.get(product.id) || 0) > product.stock)) {
      return NextResponse.json({ error: 'La quantité demandée dépasse le stock disponible.' }, { status: 409 });
    }

    const subtotal = products.reduce((total, product) => total + (product.salePrice || product.price) * (quantities.get(product.id) || 0), 0);
    const orderNumber = `EB-${Date.now().toString().slice(-8)}`;
    const createdAt = new Date();
    const order = await prisma.$transaction(async (tx) => {
      const savedOrder = await tx.order.create({
        data: {
          id: `ord_${randomUUID()}`,
          businessId: business.id,
          orderNumber,
          customerName: String(body.customerName).trim(),
          customerPhone: String(body.customerPhone).trim(),
          source: 'website',
          status: 'pending',
          paymentStatus: 'pending',
          paymentMethod: ['moncash', 'natcash', 'cash'].includes(body.paymentMethod) ? body.paymentMethod : 'moncash',
          subtotal,
          total: subtotal,
          deliveryType: 'home',
          deliveryAddress: String(body.deliveryAddress || '').trim(),
          deliveryCommune: String(body.deliveryCommune || business.commune || '').trim(),
          locationId: `loc_${business.id}`,
          timeline: JSON.stringify([{ step: 'Commande reçue', timestamp: createdAt.toISOString(), completed: true }]),
          items: { create: products.map((product) => ({ productId: product.id, productName: product.name, sku: product.sku, price: product.salePrice || product.price, quantity: quantities.get(product.id) || 1, image: JSON.parse(product.images || '[]')[0] })) },
        },
      });
      await tx.deliveryMission.create({
        data: {
          id: `del_${randomUUID()}`,
          businessId: business.id,
          orderId: savedOrder.id,
          orderNumber: savedOrder.orderNumber,
          customerName: savedOrder.customerName,
          customerPhone: savedOrder.customerPhone,
          address: savedOrder.deliveryAddress || '',
          commune: savedOrder.deliveryCommune || '',
          status: 'preparing',
          deliveryFee: 0,
          deliveryType: 'home',
          pickupLocation: 'Boutique principale',
        },
      });
      return savedOrder;
    });

    return NextResponse.json({ orderNumber: order.orderNumber }, { status: 201 });
  } catch (error) {
    console.error('Error creating public storefront order:', error);
    return NextResponse.json({ error: 'La commande n’a pas pu être enregistrée.' }, { status: 500 });
  }
}
