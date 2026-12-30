import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PATCH(request: Request) {
  try {
    const { businessId, productId, sourceId, targetId, quantity, reason, performedBy } = await request.json();
    const invalid = (error: string) => NextResponse.json({ error }, { status: 400 });
    if (![businessId, productId, sourceId, reason, performedBy].every(v => typeof v === 'string' && v.trim()) ||
        !Number.isSafeInteger(quantity) || !quantity ||
        (targetId !== undefined && (typeof targetId !== 'string' || !targetId || targetId === sourceId || quantity < 1))) {
      return invalid('Vérifiez la quantité, le motif et les boutiques.');
    }
    return await prisma.$transaction(async tx => {
      const product = await tx.product.findFirst({ where: { id: productId, businessId } });
      const locations = await tx.location.findMany({ where: { businessId }, select: { id: true, name: true } });
      if (!locations.length) locations.push({ id: `loc_${businessId}`, name: 'Boutique principale' });
      const source = locations.find(l => l.id === sourceId);
      const target = locations.find(l => l.id === targetId);
      if (!product || !source || (targetId && !target)) return invalid('Produit ou boutique introuvable.');
      let locationStocks: Record<string, number> = {};
      try {
        const parsed = JSON.parse(product.locationStocks || '{}');
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          locationStocks = Object.fromEntries(
            Object.entries(parsed).map(([id, value]) => [id, Number.isFinite(Number(value)) ? Number(value) : 0])
          );
        }
      } catch {
        // Older products may contain an invalid locationStocks value. Treat it
        // as an empty distribution and rebuild it from this movement.
        locationStocks = {};
      }
      const available = locationStocks[sourceId] ?? 0;
      const delta = target ? -quantity : quantity;
      const stock = product.stock + (target ? 0 : quantity);
      if (available + delta < 0 || stock < 0 || (target && quantity > product.stock)) {
        return invalid('Stock insuffisant dans la boutique de départ.');
      }
      locationStocks[sourceId] = available + delta;
      if (target) locationStocks[target.id] = (locationStocks[target.id] ?? 0) + quantity;
      const updated = await tx.product.updateMany({
        where: { id: productId, businessId, stock: product.stock, locationStocks: product.locationStocks },
        data: { stock, locationStocks: JSON.stringify(locationStocks) },
      });
      if (!updated.count) return NextResponse.json({ error: 'Stock modifié entre-temps. Actualisez la page.' }, { status: 409 });
      const id = crypto.randomUUID();
      const movement = await tx.stockMovement.create({ data: {
        id, businessId, productId, productName: product.name, quantity, reason, performedBy,
        type: target ? 'transfer' : quantity > 0 ? 'in' : 'out',
        previousStock: product.stock, newStock: stock,
        sourceLocation: source.name, targetLocation: target?.name,
        reference: `${target ? 'TRF' : 'STK'}-${id.slice(0, 8).toUpperCase()}`,
      } });
      return NextResponse.json({ stock, locationStocks, movement });
    });
  } catch (error) {
    console.error('Stock movement failed', error);
    return NextResponse.json({ error: 'Impossible d’enregistrer le mouvement.' }, { status: 500 });
  }
}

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
