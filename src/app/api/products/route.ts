import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialProducts } from '@/data/initialData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const products = await prisma.product.findMany({
      where: businessId ? { businessId } : undefined,
      include: {
        variants: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!businessId && (!products || products.length === 0)) {
      return NextResponse.json(initialProducts);
    }

    const formatted = products.map((p) => ({
      ...p,
      images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images,
      channels: typeof p.channels === 'string' ? JSON.parse(p.channels) : p.channels,
      locationStocks: typeof p.locationStocks === 'string' ? JSON.parse(p.locationStocks) : p.locationStocks,
      variants: p.variants?.map((v) => ({
        ...v,
        attributes: typeof v.attributes === 'string' ? JSON.parse(v.attributes) : v.attributes,
      })),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const id = data.id || `prod_${Date.now()}`;
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newProduct = await prisma.product.create({
      data: {
        id,
        businessId,
        name: data.name,
        slug,
        sku: data.sku || `SKU-${Date.now().toString().slice(-4)}`,
        barcode: data.barcode,
        description: data.description || '',
        category: data.category || 'Général',
        brand: data.brand || 'Générique',
        supplierName: data.supplierName || null,
        price: Number(data.price) || 0,
        salePrice: data.salePrice ? Number(data.salePrice) : undefined,
        cost: Number(data.cost) || 0,
        unitsPerCase: data.unitsPerCase != null ? Number(data.unitsPerCase) : null,
        purchasePricePerCaseHTG: data.purchasePricePerCaseHTG != null ? Number(data.purchasePricePerCaseHTG) : null,
        salePricePerUnitHTG: data.salePricePerUnitHTG != null ? Number(data.salePricePerUnitHTG) : null,
        salePricePerCaseHTG: data.salePricePerCaseHTG != null ? Number(data.salePricePerCaseHTG) : null,
        lotSizeUnits: data.lotSizeUnits != null ? Number(data.lotSizeUnits) : null,
        lotPriceHTG: data.lotPriceHTG != null ? Number(data.lotPriceHTG) : null,
        stock: Number(data.stock) || 0,
        minStockAlert: Number(data.minStockAlert) || 5,
        images: JSON.stringify(data.images || []),
        weight: data.weight,
        dimensions: data.dimensions,
        status: data.status || 'published',
        channels: JSON.stringify(data.channels || ['website', 'pos', 'marketplace']),
        locationStocks: JSON.stringify(data.locationStocks || {}),
        totalSold: Number(data.totalSold) || 0,
      },
      include: {
        variants: true,
      },
    });

    return NextResponse.json({
      ...newProduct,
      images: JSON.parse(newProduct.images),
      channels: JSON.parse(newProduct.channels),
      locationStocks: JSON.parse(newProduct.locationStocks),
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}


