import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: { variants: true },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({
      ...product,
      images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
      channels: typeof product.channels === 'string' ? JSON.parse(product.channels) : product.channels,
      locationStocks: typeof product.locationStocks === 'string' ? JSON.parse(product.locationStocks) : product.locationStocks,
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await request.json();

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        sku: data.sku,
        barcode: data.barcode,
        description: data.description,
        category: data.category,
        brand: data.brand,
        supplierName: data.supplierName,
        price: data.price !== undefined ? Number(data.price) : undefined,
        salePrice: data.salePrice === null ? null : data.salePrice !== undefined ? Number(data.salePrice) : undefined,
        cost: data.cost !== undefined ? Number(data.cost) : undefined,
        unitsPerCase: data.unitsPerCase !== undefined ? (data.unitsPerCase === null ? null : Number(data.unitsPerCase)) : undefined,
        purchasePricePerCaseHTG: data.purchasePricePerCaseHTG !== undefined ? (data.purchasePricePerCaseHTG === null ? null : Number(data.purchasePricePerCaseHTG)) : undefined,
        salePricePerUnitHTG: data.salePricePerUnitHTG !== undefined ? (data.salePricePerUnitHTG === null ? null : Number(data.salePricePerUnitHTG)) : undefined,
        salePricePerCaseHTG: data.salePricePerCaseHTG !== undefined ? (data.salePricePerCaseHTG === null ? null : Number(data.salePricePerCaseHTG)) : undefined,
        lotSizeUnits: data.lotSizeUnits !== undefined ? (data.lotSizeUnits === null ? null : Number(data.lotSizeUnits)) : undefined,
        lotPriceHTG: data.lotPriceHTG !== undefined ? (data.lotPriceHTG === null ? null : Number(data.lotPriceHTG)) : undefined,
        stock: data.stock !== undefined ? Number(data.stock) : undefined,
        minStockAlert: data.minStockAlert !== undefined ? Number(data.minStockAlert) : undefined,
        images: data.images ? JSON.stringify(data.images) : undefined,
        weight: data.weight,
        dimensions: data.dimensions,
        status: data.status,
        channels: data.channels ? JSON.stringify(data.channels) : undefined,
        locationStocks: data.locationStocks ? JSON.stringify(data.locationStocks) : undefined,
        totalSold: data.totalSold !== undefined ? Number(data.totalSold) : undefined,
      },
    });

    return NextResponse.json({
      ...updated,
      images: typeof updated.images === 'string' ? JSON.parse(updated.images) : updated.images,
      channels: typeof updated.channels === 'string' ? JSON.parse(updated.channels) : updated.channels,
      locationStocks: typeof updated.locationStocks === 'string' ? JSON.parse(updated.locationStocks) : updated.locationStocks,
    });
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.product.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}


