import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const [
      totalBusinesses,
      totalProducts,
      totalOrders,
      totalCustomers,
      totalUsers,
      allBusinesses,
      allProducts
    ] = await Promise.all([
      prisma.businessProfile.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.customer.count(),
      prisma.userAccount.count(),
      prisma.businessProfile.findMany({ orderBy: { updatedAt: 'desc' }, take: 10 }),
      prisma.product.findMany({ orderBy: { updatedAt: 'desc' }, take: 10 }),
    ]);

    // Calculate total flash deals (products with salePrice != null)
    const flashDealsCount = await prisma.product.count({
      where: {
        salePrice: {
          not: null,
        },
      },
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalBusinesses,
        totalProducts,
        totalFlashDeals: flashDealsCount,
        totalOrders,
        totalCustomers,
        totalUsers,
      },
      recentBusinesses: allBusinesses.map((b) => ({
        ...b,
        openingHours: typeof b.openingHours === 'string' ? JSON.parse(b.openingHours || '{}') : b.openingHours,
        socialLinks: typeof b.socialLinks === 'string' ? JSON.parse(b.socialLinks || '{}') : b.socialLinks,
      })),
      recentProducts: allProducts.map((p) => ({
        ...p,
        images: typeof p.images === 'string' ? JSON.parse(p.images || '[]') : p.images,
        channels: typeof p.channels === 'string' ? JSON.parse(p.channels || '[]') : p.channels,
      })),
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ error: 'Erreur lors de la récupération des statistiques.' }, { status: 500 });
  }
}
