import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const businesses = await prisma.businessProfile.findMany({
      orderBy: { updatedAt: 'desc' },
    });
    return NextResponse.json(
      businesses.map((b) => ({
        ...b,
        openingHours: typeof b.openingHours === 'string' ? JSON.parse(b.openingHours || '{}') : b.openingHours,
        socialLinks: typeof b.socialLinks === 'string' ? JSON.parse(b.socialLinks || '{}') : b.socialLinks,
      }))
    );
  } catch (error) {
    console.error('Error fetching businesses:', error);
    return NextResponse.json({ error: 'Erreur lors de la récupération des entreprises.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = data.id || `biz_${Date.now()}`;
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const created = await prisma.businessProfile.create({
      data: {
        id,
        name: data.name,
        legalName: data.legalName || data.name,
        slug,
        tagline: data.tagline || '',
        description: data.description || '',
        category: data.category || 'Technologie & Informatique',
        logo: data.logo || '',
        coverImage: data.coverImage || '',
        email: data.email || '',
        phone: data.phone || '',
        whatsapp: data.whatsapp || '',
        websiteUrl: data.websiteUrl || `https://${slug}.ebiznis.ht`,
        customDomain: data.customDomain || null,
        address: data.address || '',
        city: data.city || 'Pétion-Ville',
        commune: data.commune || 'Pétion-Ville',
        department: data.department || 'Ouest',
        openingHours: typeof data.openingHours === 'object' ? JSON.stringify(data.openingHours) : data.openingHours || '{}',
        socialLinks: typeof data.socialLinks === 'object' ? JSON.stringify(data.socialLinks) : data.socialLinks || '{}',
        completionPercentage: Number(data.completionPercentage) || 100,
        isVerified: data.isVerified ?? true,
        communityScore: Number(data.communityScore) || 950,
        plan: data.plan || 'standard',
        billingMethod: data.billingMethod || 'moncash',
        billingStatus: data.billingStatus || 'active',
        moncashPhone: data.moncashPhone || null,
        natcashPhone: data.natcashPhone || null,
      },
    });

    return NextResponse.json({ success: true, business: created });
  } catch (error) {
    console.error('Error creating business:', error);
    return NextResponse.json({ error: 'Erreur lors de la création de l’entreprise.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    if (!data.id) {
      return NextResponse.json({ error: 'ID entreprise requis.' }, { status: 400 });
    }

    const updated = await prisma.businessProfile.update({
      where: { id: data.id },
      data: {
        name: data.name,
        legalName: data.legalName,
        slug: data.slug,
        tagline: data.tagline,
        description: data.description,
        category: data.category,
        logo: data.logo,
        coverImage: data.coverImage,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp,
        websiteUrl: data.websiteUrl,
        customDomain: data.customDomain,
        address: data.address,
        city: data.city,
        commune: data.commune,
        department: data.department,
        openingHours: typeof data.openingHours === 'object' ? JSON.stringify(data.openingHours) : data.openingHours,
        socialLinks: typeof data.socialLinks === 'object' ? JSON.stringify(data.socialLinks) : data.socialLinks,
        completionPercentage: data.completionPercentage,
        isVerified: data.isVerified,
        communityScore: data.communityScore,
        plan: data.plan,
        billingMethod: data.billingMethod,
        billingStatus: data.billingStatus,
        moncashPhone: data.moncashPhone,
        natcashPhone: data.natcashPhone,
      },
    });

    return NextResponse.json({ success: true, business: updated });
  } catch (error) {
    console.error('Error updating business:', error);
    return NextResponse.json({ error: 'Erreur lors de la mise à jour de l’entreprise.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID entreprise requis.' }, { status: 400 });
    }

    await prisma.businessProfile.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Entreprise supprimée avec succès.' });
  } catch (error) {
    console.error('Error deleting business:', error);
    return NextResponse.json({ error: 'Erreur lors de la suppression de l’entreprise.' }, { status: 500 });
  }
}
