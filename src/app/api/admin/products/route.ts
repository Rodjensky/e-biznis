import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const flashOnly = searchParams.get('flash') === 'true';

    const whereClause: any = {};
    if (flashOnly) {
      whereClause.salePrice = { not: null };
    }

    const products = await prisma.product.findMany({
      where: whereClause,
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(
      products.map((p) => ({
        ...p,
        images: typeof p.images === 'string' ? JSON.parse(p.images || '[]') : p.images,
        channels: typeof p.channels === 'string' ? JSON.parse(p.channels || '[]') : p.channels,
        locationStocks: typeof p.locationStocks === 'string' ? JSON.parse(p.locationStocks || '{}') : p.locationStocks,
      }))
    );
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Erreur lors de la récupération des produits.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = data.id || `prod_${Date.now()}`;
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const created = await prisma.product.create({
      data: {
        id,
        name: data.name,
        slug,
        sku: data.sku || `SKU-${Date.now().toString().slice(-4)}`,
        barcode: data.barcode || null,
        description: data.description || '',
        category: data.category || 'Technologie & Informatique',
        brand: data.brand || 'Générique',
        price: Number(data.price) || 0,
        salePrice: data.salePrice ? Number(data.salePrice) : null,
        cost: Number(data.cost) || 0,
        stock: Number(data.stock) || 0,
        minStockAlert: Number(data.minStockAlert) || 5,
        images: typeof data.images === 'string' ? data.images : JSON.stringify(data.images || []),
        weight: data.weight || null,
        dimensions: data.dimensions || null,
        status: data.status || 'published',
        channels: typeof data.channels === 'string' ? data.channels : JSON.stringify(data.channels || ['website', 'pos', 'marketplace']),
        locationStocks: typeof data.locationStocks === 'string' ? data.locationStocks : JSON.stringify(data.locationStocks || { loc_petionville: Number(data.stock) || 0 }),
        totalSold: Number(data.totalSold) || 0,
      },
    });

    return NextResponse.json({ success: true, product: created });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Erreur lors de la création du produit.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    if (!data.id) {
      return NextResponse.json({ error: 'ID produit requis.' }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id: data.id },
      data: {
        name: data.name,
        slug: data.slug,
        sku: data.sku,
        barcode: data.barcode,
        description: data.description,
        category: data.category,
        brand: data.brand,
        price: Number(data.price),
        salePrice: data.salePrice !== undefined ? (data.salePrice ? Number(data.salePrice) : null) : undefined,
        cost: Number(data.cost),
        stock: Number(data.stock),
        minStockAlert: Number(data.minStockAlert),
        images: typeof data.images === 'string' ? data.images : JSON.stringify(data.images || []),
        status: data.status,
      },
    });

    return NextResponse.json({ success: true, product: updated });
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Erreur lors de la mise à jour du produit.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID produit requis.' }, { status: 400 });
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Produit supprimé avec succès.' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Erreur lors de la suppression du produit.' }, { status: 500 });
  }
}
